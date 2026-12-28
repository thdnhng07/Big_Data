"""Debatiom server: serves the site and its SQLite database, on this computer only.

  python3 server.py --import "<Google Sheet link or .xlsx file>"   fill the database (once)
  python3 server.py --create-admin                                 add an admin account
  python3 server.py                                                run the site
"""
import argparse
import getpass
import hashlib
import hmac
import io
import json
import mimetypes
import re
import secrets
import sqlite3
import sys
from contextlib import closing
from datetime import datetime
from http.cookies import SimpleCookie
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, unquote, urlsplit
from urllib.request import urlopen

ROOT = Path(__file__).resolve().parent
DB = ROOT / 'debatiom.db'
# Parents before children, so foreign keys hold while importing.
TABLES = ['User', 'Debater', 'Judge', 'Spar_Details', 'Spar_Booking', 'Transaction', 'Site_Visit']
PAGE = 25

CHOICES = {
    'city': ['Hanoi', 'Ho Chi Minh City', 'Hai Phong', 'Da Nang', 'Can Tho', 'Hue', 'Other'],
    'institution': ['Junior High School', 'High School', 'Other'],
    'experience': ['Novice', 'Intermediate', 'Advanced'],
    'channel': ['Facebook', 'TikTok', 'Google', 'FriendReferral', 'SchoolClub', 'Other'],
    'judgeLevel': ['Regional', 'National', 'International'],
}


class Refused(Exception):
    """A request the user can fix. The code is translated in js/content.js."""
    def __init__(self, code, status=400):
        super().__init__(code)
        self.code, self.status = code, status


def connect(path=None):
    db = sqlite3.connect(path or DB, isolation_level=None)
    db.row_factory = sqlite3.Row
    db.execute('PRAGMA foreign_keys = ON')
    return db


# ---------- passwords ----------
def hash_password(password, salt=None):
    salt = salt or secrets.token_hex(16)
    digest = hashlib.scrypt(password.encode(), salt=bytes.fromhex(salt), n=2**15, r=8, p=1, maxmem=2**26)
    return f'scrypt${salt}${digest.hex()}'


def check_password(password, stored):
    # Accounts from the sheet have bcrypt hashes, which Python cannot check without an extra package.
    if not stored.startswith('scrypt$'):
        return False
    return hmac.compare_digest(hash_password(password, stored.split('$')[1]), stored)


# ---------- import ----------
def clean(value):
    if isinstance(value, datetime):
        return value.strftime('%Y-%m-%d %H:%M:%S')
    if isinstance(value, (bool, float)) and value == int(value):
        return int(value)
    return None if value == '' else value


def import_rows(db, sheets):
    """sheets: {table: [header, row, ...]}. All or nothing."""
    db.execute('BEGIN')
    try:
        for table in TABLES:
            if table not in sheets:
                raise ValueError(f'the sheet has no "{table}" tab')
            header, *rows = sheets[table]
            columns = [c['name'] for c in db.execute(f'PRAGMA table_info("{table}")')]
            if [h for h in header if h] != columns:
                raise ValueError(f'the columns of "{table}" do not match the ERD: expected {columns}')
            rows = [[clean(v) for v in row[:len(columns)]] for row in rows if any(v not in (None, '') for v in row)]
            db.executemany(f'INSERT INTO "{table}" VALUES ({",".join("?" * len(columns))})', rows)
        bad = db.execute('''SELECT COUNT(*) FROM Spar_Details s WHERE NOT EXISTS
            (SELECT 1 FROM Spar_Booking b WHERE b.Spar_ID = s.Spar_ID AND b.Is_Host = 1)''').fetchone()[0]
        if bad:
            raise ValueError(f'{bad} spars have no host')
        bad = db.execute('''SELECT COUNT(*) FROM "User" WHERE User_ID NOT IN
            (SELECT Debater_ID FROM Debater UNION SELECT Judge_ID FROM Judge)''').fetchone()[0]
        if bad:
            raise ValueError(f'{bad} users have no Debater or Judge row')
        db.execute('COMMIT')
    except BaseException:
        db.execute('ROLLBACK')
        raise


def import_sheet(source):
    if DB.exists():
        sys.exit(f'{DB.name} already exists. Importing again would lose new sign-ups, so move or delete that file first.')
    try:
        import openpyxl
    except ImportError:
        sys.exit('The import needs openpyxl: python3 -m pip install openpyxl')
    link = re.match(r'https://docs\.google\.com/spreadsheets/d/([\w-]+)', source)
    if link:
        with urlopen(f'https://docs.google.com/spreadsheets/d/{link[1]}/export?format=xlsx', timeout=60) as response:
            data = response.read()
    else:
        data = Path(source).read_bytes()
    book = openpyxl.load_workbook(io.BytesIO(data), data_only=True)
    # Built under another name, so a failed import never leaves a half-filled database.
    draft = DB.with_name(DB.name + '.new')
    draft.unlink(missing_ok=True)
    with closing(connect(draft)) as db:
        db.executescript((ROOT / 'schema.sql').read_text())
        try:
            import_rows(db, {ws.title: list(ws.iter_rows(values_only=True)) for ws in book})
        except (ValueError, sqlite3.Error) as error:
            sys.exit(f'Import stopped, nothing was saved: {error}')
        counts = {name: db.execute(f'SELECT COUNT(*) FROM "{name}"').fetchone()[0] for name in TABLES}
    draft.chmod(0o600)
    draft.rename(DB)
    print('Imported', ', '.join(f'{n} {name}' for name, n in counts.items()))


# ---------- accounts ----------
def text(data, key, limit=100):
    value = data.get(key)
    value = value.strip() if isinstance(value, str) else ''
    if not value or len(value) > limit:
        raise Refused('invalid')
    return value


def choice(data, key):
    if data.get(key) not in CHOICES[key]:
        raise Refused('invalid')
    return data[key]


def register(db, data):
    role = data.get('role')
    if role not in ('Debater', 'Judge'):
        raise Refused('invalid')
    name, username, email, city = text(data, 'fullName'), text(data, 'username', 30), text(data, 'email', 254), choice(data, 'city')
    if not re.fullmatch(r'\w{3,30}', username):
        raise Refused('username_invalid')
    if not re.fullmatch(r'[^@\s]+@[^@\s]+\.[^@\s]+', email):
        raise Refused('email_invalid')
    password = data.get('password')
    if not isinstance(password, str) or not 8 <= len(password) <= 200:
        raise Refused('invalid')
    if role == 'Debater':
        details = [choice(data, 'institution'), 0, choice(data, 'experience'), choice(data, 'channel')]
    else:
        years = str(data.get('years', ''))
        if not re.fullmatch(r'[0-9]{1,2}', years):
            raise Refused('years_invalid')
        details = [choice(data, 'judgeLevel'), int(years)]
    hashed = hash_password(password)
    db.execute('BEGIN IMMEDIATE')  # one sign-up at a time, so two cannot take the same ID
    try:
        for column, value in (('Username', username), ('Email', email)):
            if db.execute(f'SELECT 1 FROM "User" WHERE {column} = ?', [value]).fetchone():
                raise Refused(f'{column.lower()}_taken', 409)
        last = db.execute('SELECT MAX(CAST(SUBSTR(User_ID, 2) AS INTEGER)) FROM "User" WHERE User_Type = ?', [role]).fetchone()[0]
        user_id = f'{role[0]}{(last or 0) + 1:04d}'
        db.execute('INSERT INTO "User" VALUES (?,?,?,?,?,?,?,?)',
                   [user_id, name, username, email, hashed, role, city, clean(datetime.now())])
        db.execute(f'INSERT INTO {role} VALUES ({",".join("?" * (len(details) + 1))})', [user_id, *details])
        db.execute('COMMIT')
    except BaseException:
        db.execute('ROLLBACK')
        raise
    return {'id': user_id, 'name': name, 'role': role}


def login(db, data):
    who, password = text(data, 'email', 254), data.get('password')
    if isinstance(password, str) and len(password) <= 200:
        for row in db.execute('SELECT * FROM "User" WHERE Email = ? OR Username = ?', [who, who]).fetchall():
            if check_password(password, row['Password_Hash']):
                return {'id': row['User_ID'], 'name': row['Full_Name'], 'role': row['User_Type']}
        admin = db.execute('SELECT * FROM Admin WHERE Username = ?', [who]).fetchone()
        if admin and check_password(password, admin['Password_Hash']):
            return {'id': None, 'name': admin['Username'], 'role': 'Admin'}
    raise Refused('bad_login', 401)


def create_admin(db, username, password):
    if not re.fullmatch(r'\w{3,30}', username):
        raise ValueError('The username needs 3 to 30 letters, digits or underscores.')
    if len(password) < 8:
        raise ValueError('The password needs at least 8 characters.')
    if db.execute('SELECT 1 FROM Admin WHERE Username = ?', [username]).fetchone():
        raise ValueError('That admin already exists.')
    db.execute('INSERT INTO Admin VALUES (?, ?)', [username, hash_password(password)])


# ---------- reading ----------
def spars(db):
    """Every spar in the database with its accepted people, newest first. No contact details."""
    people = {}
    for row in db.execute('''SELECT b.Spar_ID, b.Is_Host, u.Full_Name, u.Username, u.User_Type,
            COALESCE(d.Experience_Level, j.Judge_Level) AS Level
            FROM Spar_Booking b JOIN "User" u ON u.User_ID = COALESCE(b.Debater_ID, b.Judge_ID)
            LEFT JOIN Debater d ON d.Debater_ID = u.User_ID LEFT JOIN Judge j ON j.Judge_ID = u.User_ID
            WHERE b.Booking_Status = 'Accepted' ORDER BY b.Is_Host DESC, b.Created_At'''):
        people.setdefault(row['Spar_ID'], []).append(
            {'name': row['Full_Name'], 'username': row['Username'], 'level': row['Level'], 'type': row['User_Type'], 'host': bool(row['Is_Host'])})
    return [{**dict(row), 'people': people.get(row['Spar_ID'], [])}
            for row in db.execute('SELECT * FROM Spar_Details ORDER BY Start_Time DESC, Spar_ID DESC')]


GROUPS = [
    ('User', ['User_Type', 'City']),
    ('Debater', ['Institution_Level', 'Experience_Level', 'Signup_Channel']),
    ('Judge', ['Judge_Level']),
    ('Spar_Details', ['Spar_Status', 'Cancel_Reason', 'Fee_Mode', 'Language', 'Motion_Type', 'Motion_Topic']),
    ('Spar_Booking', ['Booking_Status', 'Join_Method', 'Attendance_Status']),
    ('Transaction', ['Transaction_Type', 'Payment_Method']),
    ('Site_Visit', ['Device_Type']),
]
NUMBERS = [
    ('balance', 'SELECT Current_Balance FROM Debater'),
    ('years', 'SELECT Years_Experience FROM Judge'),
    ('topup', 'SELECT Amount_VND FROM "Transaction" WHERE Transaction_Type = \'Top_Up\''),
    ('sparMinutes', 'SELECT (julianday(End_Time) - julianday(Start_Time)) * 1440 FROM Spar_Details'),
    ('visitMinutes', 'SELECT (julianday(Last_Activity_At) - julianday(Visit_Start)) * 1440 FROM Site_Visit'),
]


def stats(db):
    """Totals only: nothing here identifies a person."""
    numbers = {}
    for key, sql in NUMBERS:
        v = sorted(row[0] for row in db.execute(sql))
        if v:
            middle = len(v) // 2
            numbers[key] = {'count': len(v), 'min': v[0], 'max': v[-1], 'sum': sum(v), 'mean': sum(v) / len(v),
                            'median': v[middle] if len(v) % 2 else (v[middle - 1] + v[middle]) / 2}
    return {
        'counts': {name: db.execute(f'SELECT COUNT(*) FROM "{name}"').fetchone()[0] for name in TABLES},
        'groups': [{'table': table, 'column': column, 'values': [list(row) for row in db.execute(
            f'SELECT {column}, COUNT(*) FROM "{table}" WHERE {column} IS NOT NULL GROUP BY 1 ORDER BY 2 DESC, 1')]}
            for table, columns in GROUPS for column in columns],
        'numbers': numbers,
        'period': list(db.execute('SELECT MIN(Visit_Start), (SELECT MAX(Start_Time) FROM Spar_Details) FROM Site_Visit').fetchone()),
    }


def admin_table(db, table, query, page):
    if table not in TABLES:
        raise Refused('not_found', 404)
    columns = [c['name'] for c in db.execute(f'PRAGMA table_info("{table}")') if c['name'] != 'Password_Hash']
    where = ' OR '.join(f"instr(lower({c}), lower(?)) > 0" for c in columns)
    args = [query] * len(columns)
    total = db.execute(f'SELECT COUNT(*) FROM "{table}" WHERE {where}' if query else f'SELECT COUNT(*) FROM "{table}"', args if query else []).fetchone()[0]
    pages = max(1, -(-total // PAGE))
    page = min(max(1, page), pages)
    rows = db.execute(f'SELECT {",".join(columns)} FROM "{table}" {"WHERE " + where if query else ""} ORDER BY 1 LIMIT {PAGE} OFFSET {(page - 1) * PAGE}',
                      args if query else []).fetchall()
    return {'columns': columns, 'rows': [list(r) for r in rows], 'total': total, 'page': page, 'pages': pages}


# ---------- web ----------
SESSIONS = {}  # shortcut: kept in memory, so a restart signs everyone out; use a table if the site is ever hosted


class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        self.answer(self.get)

    def do_POST(self):
        self.answer(self.post)

    def answer(self, action):
        self.new_cookie = None
        try:
            # Another website must not reach this server by pointing its own name at 127.0.0.1.
            if self.headers.get('Host', '').rsplit(':', 1)[0] not in ('localhost', '127.0.0.1'):
                raise Refused('forbidden', 403)
            action(urlsplit(self.path))
        except Refused as error:
            self.send(error.status, {'error': error.code})
        except ConnectionError:
            pass
        except Exception as error:
            self.log_error('%s: %s', type(error).__name__, error)
            self.send(500, {'error': 'server'})

    def get(self, url):
        path = unquote(url.path)
        if not path.startswith('/api/'):
            return self.static(path)
        user = SESSIONS.get(self.token())
        if path == '/api/me':
            return self.send(200, user)
        with closing(connect()) as db:
            if path == '/api/spars':
                return self.send(200, spars(db))
            if path == '/api/stats':
                return self.send(200, stats(db))
            if path.startswith('/api/admin/'):
                if not user or user['role'] != 'Admin':
                    raise Refused('forbidden', 403)
                q = parse_qs(url.query)
                page = q.get('page', ['1'])[0]
                return self.send(200, admin_table(db, path.removeprefix('/api/admin/'), q.get('q', [''])[0].strip(),
                                                  int(page) if re.fullmatch(r'[0-9]{1,6}', page) else 1))
        raise Refused('not_found', 404)

    def post(self, url):
        # Requiring JSON stops a form on another website from posting here.
        if self.headers.get_content_type() != 'application/json':
            raise Refused('invalid', 415)
        size = self.headers.get('Content-Length', '')
        if not re.fullmatch(r'[0-9]{1,5}', size) or int(size) > 10_000:
            raise Refused('invalid', 413)
        try:
            data = json.loads(self.rfile.read(int(size)))
        except ValueError:
            raise Refused('invalid') from None
        if not isinstance(data, dict):
            raise Refused('invalid')
        if url.path == '/api/logout':
            SESSIONS.pop(self.token(), None)
            self.new_cookie = 'session=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0'
            return self.send(200, None)
        action = {'/api/register': register, '/api/login': login}.get(url.path)
        if not action:
            raise Refused('not_found', 404)
        with closing(connect()) as db:
            user = action(db, data)
        SESSIONS.pop(self.token(), None)
        token = secrets.token_urlsafe(32)
        SESSIONS[token] = user
        self.new_cookie = f'session={token}; Path=/; HttpOnly; SameSite=Strict'
        self.send(200, user)

    def token(self):
        cookie = SimpleCookie(self.headers.get('Cookie', '')).get('session')
        return cookie.value if cookie else None

    def static(self, path):
        # Only the site's own files: never the database, the source or .git.
        file = (ROOT / ('index.html' if path == '/' else path.lstrip('/'))).resolve()
        public = file == ROOT / 'index.html' or any(file.is_relative_to(ROOT / d) for d in ('css', 'js', 'assets'))
        if not public or not file.is_file():
            raise Refused('not_found', 404)
        self.send(200, file.read_bytes(), mimetypes.guess_type(file.name)[0] or 'application/octet-stream')

    def send(self, status, body, kind='application/json'):
        if not isinstance(body, bytes):
            body = json.dumps(body, ensure_ascii=False).encode()
        self.send_response(status)
        self.send_header('Content-Type', kind if kind.startswith('image/') else f'{kind}; charset=utf-8')
        self.send_header('Content-Length', str(len(body)))
        self.send_header('Cache-Control', 'no-store')
        self.send_header('X-Content-Type-Options', 'nosniff')
        if self.new_cookie:
            self.send_header('Set-Cookie', self.new_cookie)
        self.end_headers()
        self.wfile.write(body)


def main():
    parser = argparse.ArgumentParser(description='Debatiom server')
    parser.add_argument('--import', dest='source', metavar='SHEET', help='Google Sheet link or .xlsx file to fill the database from')
    parser.add_argument('--create-admin', action='store_true')
    parser.add_argument('--port', type=int, default=8000)
    args = parser.parse_args()
    if args.source:
        return import_sheet(args.source)
    if not DB.exists():
        sys.exit('No database yet. Fill it first: python3 server.py --import "<Google Sheet link or .xlsx file>"')
    if args.create_admin:
        with closing(connect()) as db:
            try:
                create_admin(db, input('Admin username: ').strip(), getpass.getpass('Password (8+ characters, not shown): '))
            except ValueError as error:
                sys.exit(str(error))
        return print('Admin created. Sign in on the normal sign-in page with this username.')
    server = ThreadingHTTPServer(('127.0.0.1', args.port), Handler)
    print(f'Debatiom is running at http://localhost:{args.port}  (Ctrl+C to stop)')
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass


if __name__ == '__main__':
    main()
