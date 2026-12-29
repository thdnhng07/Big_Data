"""Debatiom server. On this computer it serves the whole site. On Vercel, api/index.py uses it for /api/.
The data is in the MySQL database that DATABASE_URL names: mysql://user:password@host:port/database

  python3 server.py --create-tables             make the empty tables (once)
  python3 server.py --import SOURCE             or make and fill them, from a Google Sheet link, .xlsx file or old debatiom.db
  python3 server.py --create-admin              add an admin account
  python3 server.py                             run the site
"""
import argparse
import getpass
import hashlib
import hmac
import io
import json
import mimetypes
import os
import re
import secrets
import sqlite3  # only to import an old debatiom.db
import ssl
import sys
from contextlib import closing, contextmanager
from datetime import datetime, timedelta, timezone
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, unquote, urlsplit
from urllib.request import urlopen

import pymysql
from pymysql.constants import FIELD_TYPE

try:
    import bcrypt  # only the accounts imported from the sheet need it
except ImportError:
    bcrypt = None

ROOT = Path(__file__).resolve().parent
PUBLIC = ROOT / 'public'
DATABASE_URL = os.environ.get('DATABASE_URL', '')
HOSTED = bool(os.environ.get('VERCEL'))
VIETNAM = timezone(timedelta(hours=7))  # no daylight saving time
SESSION_LASTS = timedelta(days=7)
# Parents before children, so foreign keys hold while importing.
TABLES = ['User', 'Debater', 'Judge', 'Spar_Details', 'Spar_Booking', 'Transaction', 'Site_Visit']
PAGE = 25
ThreadingHTTPServer.request_queue_size = 128  # the default of 5 drops connections when several people click at once

CHOICES = {
    'city': ['Hanoi', 'Ho Chi Minh City', 'Hai Phong', 'Da Nang', 'Can Tho', 'Hue', 'Other'],
    'institution': ['Junior High School', 'High School', 'Other'],
    'experience': ['Novice', 'Intermediate', 'Advanced'],
    'channel': ['Facebook', 'TikTok', 'Google', 'FriendReferral', 'SchoolClub', 'Other'],
    'judgeLevel': ['Regional', 'National', 'International'],
    'feeMode': ['Free', 'Paid'],
    'language': ['English', 'Vietnamese'],
    'motionType': ['Prepared', 'Impromptu'],
    'motionTopic': ['Education', 'Society', 'Technology', 'Economics', 'Environment', 'Politics'],
    'method': ['BankApp', 'EWallet'],
}

# The rules of the product description (tab 26/12).
FEE = 59  # coins per debater in a Paid spar
MIN_DEBATERS, MAX_DEBATERS = 4, 6
CREATE_AHEAD = timedelta(hours=2)
JOIN_CLOSES = timedelta(minutes=15)
SEATS = [(side, position) for position in (1, 2, 3) for side in ('Proposition', 'Opposition')]
COIN_VND = 1000
PACKS = [50, 100, 200, 500]


class Refused(Exception):
    """A request the user can fix. The code is translated in js/content.js."""
    def __init__(self, code, status=400):
        super().__init__(code)
        self.code, self.status = code, status


def clock():
    """The time in Vietnam, wherever the server is."""
    return datetime.now(VIETNAM).replace(tzinfo=None)


class Row(tuple):
    """One result row: row[0], row['Column'] and dict(row) all work."""
    names = {}

    def __getitem__(self, key):
        return super().__getitem__(self.names[key] if isinstance(key, str) else key)

    def keys(self):
        return list(self.names)


class Cursor(pymysql.cursors.Cursor):
    def _do_get_result(self):
        super()._do_get_result()
        if self._rows:
            kind = type('Row', (Row,), {'names': {column[0]: n for n, column in enumerate(self.description)}})
            self._rows = tuple(map(kind, self._rows))


class Database:
    """A MySQL connection. The queries mark values with ?, so % keeps its meaning in LIKE."""
    def __init__(self, **options):
        self.link = pymysql.connect(cursorclass=Cursor, **options)

    def execute(self, sql, args=None):
        cursor = self.link.cursor()
        cursor.execute(sql.replace('?', '%s') if args else sql, args or None)
        return cursor

    def executemany(self, sql, rows):
        self.link.cursor().executemany(sql.replace('?', '%s'), rows)

    def columns(self, table):
        return [row['Field'] for row in self.execute(f'SHOW COLUMNS FROM "{table}"')]

    def close(self):
        self.link.close()


def connect():
    url = urlsplit(DATABASE_URL)
    if url.scheme != 'mysql' or not url.hostname:
        raise RuntimeError('DATABASE_URL is not set. It looks like mysql://user:password@host:port/database')
    if HOSTED and url.hostname.endswith('.railway.internal'):
        raise RuntimeError("DATABASE_URL is Railway's private address, which only works inside Railway. Use MYSQL_PUBLIC_URL")
    options = {}
    if url.hostname not in ('localhost', '127.0.0.1'):
        # Always encrypted. The certificate is not checked, because Railway's MySQL signs its own.
        options['ssl'] = ssl.create_default_context()
        options['ssl'].check_hostname, options['ssl'].verify_mode = False, ssl.CERT_NONE
    return Database(
        host=url.hostname, port=url.port or 3306, user=unquote(url.username or ''), password=unquote(url.password or ''),
        database=url.path.strip('/'), charset='utf8mb4', autocommit=True, connect_timeout=10, read_timeout=30, write_timeout=30,
        init_command="SET SESSION sql_mode = CONCAT(@@sql_mode, ',ANSI_QUOTES')",
        # Times stay text (YYYY-MM-DD HH:MM:SS), and sums are plain numbers.
        conv={**pymysql.converters.conversions, FIELD_TYPE.DATETIME: str, FIELD_TYPE.NEWDECIMAL: lambda v: float(v) if '.' in v else int(v)},
        **options)


@contextmanager
def writing(db):
    """One change at a time, saved completely or not at all."""
    # Taken before the transaction starts, so that it sees everything the previous one saved.
    if not db.execute("SELECT GET_LOCK(CONCAT(DATABASE(), '.writing'), 15)").fetchone()[0]:
        raise RuntimeError('the database is busy')
    try:
        db.execute('START TRANSACTION')
        try:
            yield
            db.execute('COMMIT')
        except BaseException:
            db.execute('ROLLBACK')
            raise
    finally:
        db.execute("SELECT RELEASE_LOCK(CONCAT(DATABASE(), '.writing'))")


def create_tables(db):
    """Runs schema.sql. Its DELIMITER lines are for MySQL Workbench, and MySQL itself does not know them."""
    end, statement = ';', ''
    for line in (ROOT / 'schema.sql').read_text().splitlines():
        if line.startswith('DELIMITER '):
            end = line.split()[1]
            continue
        statement += line + '\n'
        if line.endswith(end):
            db.execute(statement.rstrip().removesuffix(end))
            statement = ''


# ---------- passwords ----------
def hash_password(password, salt=None):
    salt = salt or secrets.token_hex(16)
    digest = hashlib.scrypt(password.encode(), salt=bytes.fromhex(salt), n=2**15, r=8, p=1, maxmem=2**26)
    return f'scrypt${salt}${digest.hex()}'


def check_password(password, stored):
    if not stored.startswith('scrypt$'):
        # bcrypt reads 72 bytes at most, and newer versions refuse longer passwords.
        return bool(bcrypt) and bcrypt.checkpw(password.encode()[:72], stored.encode())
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
    db.execute('START TRANSACTION')
    try:
        for table in [*TABLES, 'Admin'] if 'Admin' in sheets else TABLES:
            if table not in sheets:
                raise ValueError(f'the sheet has no "{table}" tab')
            header, *rows = sheets[table]
            columns = db.columns(table)
            # Blank columns are only harmless after the last one: anywhere else they would shift the values.
            if list(header[:len(columns)]) != columns or any(header[len(columns):]):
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


def read_source(source):
    """{table: [header, row, ...]} from a Google Sheet, an .xlsx file, or the SQLite file that older versions used."""
    if source.endswith('.db'):
        with closing(sqlite3.connect(f'{Path(source).resolve().as_uri()}?mode=ro', uri=True)) as old:
            sheets = {}
            admins = [name for name, in old.execute("SELECT name FROM sqlite_master WHERE name = 'Admin'")]
            for table in TABLES + admins:
                rows = old.execute(f'SELECT * FROM "{table}"')
                sheets[table] = [[column[0] for column in rows.description], *rows]
            return sheets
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
    return {ws.title: list(ws.iter_rows(values_only=True)) for ws in book if ws.title in TABLES}  # never admins from a sheet


def import_source(db, source):
    if not db.execute("SHOW TABLES LIKE 'User'").fetchone():
        create_tables(db)
    elif db.execute('SELECT 1 FROM "User" LIMIT 1').fetchone():
        sys.exit('This database already has users, so nothing was imported.')
    try:
        sheets = read_source(source)
        if db.execute('SELECT 1 FROM Admin LIMIT 1').fetchone():
            sheets.pop('Admin', None)  # keep the admins that are already there
        import_rows(db, sheets)
    except (ValueError, pymysql.MySQLError) as error:
        sys.exit(f'Import stopped, nothing was saved: {error}')
    counts = {name: db.execute(f'SELECT COUNT(*) FROM "{name}"').fetchone()[0] for name in [*TABLES, 'Admin']}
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
    # Only a-z, digits and underscores: other letters can look the same and still be different names.
    if not re.fullmatch(r'\w{3,30}', username, re.ASCII):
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
    with writing(db):  # one sign-up at a time, so two cannot take the same ID
        for column, value in (('Username', username), ('Email', email)):
            if db.execute(f'SELECT 1 FROM "User" WHERE {column} = ?', [value]).fetchone():
                raise Refused(f'{column.lower()}_taken', 409)
        last = db.execute('SELECT MAX(CAST(SUBSTR(User_ID, 2) AS UNSIGNED)) FROM "User" WHERE User_Type = ?', [role]).fetchone()[0]
        user_id = f'{role[0]}{(last or 0) + 1:04d}'
        db.execute('INSERT INTO "User" VALUES (?,?,?,?,?,?,?,?)',
                   [user_id, name, username, email, hashed, role, city, clean(clock())])
        db.execute(f'INSERT INTO {role} VALUES ({",".join("?" * (len(details) + 1))})', [user_id, *details])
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
    if not re.fullmatch(r'\w{3,30}', username, re.ASCII):
        raise ValueError('The username needs 3 to 30 characters: a-z, digits or underscores.')
    if len(password) < 8:
        raise ValueError('The password needs at least 8 characters.')
    if db.execute('SELECT 1 FROM Admin WHERE Username = ?', [username]).fetchone():
        raise ValueError('That admin already exists.')
    db.execute('INSERT INTO Admin VALUES (?, ?)', [username, hash_password(password)])


def token_hash(token):
    """Only this is saved, so nobody can sign in with what is in the database."""
    return hashlib.sha256(token.encode()).hexdigest()


def start_session(db, user):
    token, now = secrets.token_urlsafe(32), clock()
    db.execute('DELETE FROM Session WHERE Expires_At <= ?', [clean(now)])
    db.execute('INSERT INTO Session VALUES (?,?,?,?)',
               [token_hash(token), user['id'], user['name'] if user['role'] == 'Admin' else None, clean(now + SESSION_LASTS)])
    return token


def end_session(db, token):
    if token:
        db.execute('DELETE FROM Session WHERE Token_Hash = ?', [token_hash(token)])


def signed_in(db, token):
    row = token and db.execute('''SELECT s.User_ID, s.Admin_Username, u.Full_Name, u.User_Type FROM Session s LEFT JOIN "User" u ON u.User_ID = s.User_ID
        WHERE s.Token_Hash = ? AND s.Expires_At > ?''', [token_hash(token), clean(clock())]).fetchone()
    if not row:
        return None
    if row['Admin_Username']:
        return {'id': None, 'name': row['Admin_Username'], 'role': 'Admin'}
    return {'id': row['User_ID'], 'name': row['Full_Name'], 'role': row['User_Type']}


def profile(db, user):
    """What the browser may know about the signed-in account."""
    if user and user['role'] == 'Debater':
        return {**user, 'balance': balance(db, user['id'])}
    return user


# ---------- coins ----------
def balance(db, debater):
    return db.execute('SELECT Current_Balance FROM Debater WHERE Debater_ID = ?', [debater]).fetchone()[0]


def held(db, debater):
    """Coins promised to open spars. They are only taken when the spar is confirmed."""
    return db.execute("""SELECT COALESCE(SUM(s.Fee_Coins), 0) FROM Spar_Booking b JOIN Spar_Details s USING (Spar_ID)
        WHERE b.Debater_ID = ? AND b.Booking_Status = 'Accepted' AND s.Spar_Status IS NULL""", [debater]).fetchone()[0]


def next_id(db, table, column, letter, width):
    last = db.execute(f'SELECT MAX(CAST(SUBSTR({column}, 2) AS UNSIGNED)) FROM "{table}"').fetchone()[0]
    return f'{letter}{(last or 0) + 1:0{width}d}'


def move_coins(db, debater, kind, coins, now, spar=None, payment=(None, None, None)):
    """Changes the balance and records it. Always inside writing()."""
    after = balance(db, debater) + (coins if kind == 'Top_Up' else -coins)
    db.execute('UPDATE Debater SET Current_Balance = ? WHERE Debater_ID = ?', [after, debater])
    db.execute('INSERT INTO "Transaction" VALUES (?,?,?,?,?,?,?,?,?,?)',
               [next_id(db, 'Transaction', 'Transaction_ID', 'T', 5), debater, spar, kind, coins, after, clean(now), *payment])


def top_up(db, user, data):
    """shortcut: no money moves. Replace with a PayOS order, and add the coins only when PayOS confirms it, before going online."""
    if user['role'] != 'Debater':
        raise Refused('forbidden', 403)
    coins, method = data.get('coins'), choice(data, 'method')
    if type(coins) is not int or coins not in PACKS:
        raise Refused('invalid')
    now = clock()
    with writing(db):
        prefix = f'DEMO{now:%y%m%d}'  # payments in the sheet start with PAY
        today = db.execute('SELECT COUNT(*) FROM "Transaction" WHERE Payment_Reference LIKE ?', [prefix + '%']).fetchone()[0]
        move_coins(db, user['id'], 'Top_Up', coins, now, payment=(coins * COIN_VND, method, f'{prefix}{today + 1:04d}'))


def wallet(db, user):
    if not user or user['role'] != 'Debater':
        raise Refused('forbidden', 403)
    return {'balance': balance(db, user['id']), 'held': held(db, user['id']), 'transactions': [dict(row) for row in db.execute(
        """SELECT t.Transaction_Type, t.Amount, t.Current_Balance, t.Timestamp, t.Amount_VND, t.Payment_Method, t.Spar_ID, s.Motion_Topic
           FROM "Transaction" t LEFT JOIN Spar_Details s USING (Spar_ID) WHERE t.Debater_ID = ? ORDER BY t.Transaction_ID DESC""", [user['id']])]}


# ---------- spar rooms ----------
def accepted(db, spar_id):
    """(judges, debaters) who are in the spar."""
    return tuple(db.execute("""SELECT COUNT(Judge_ID), COUNT(Debater_ID) FROM Spar_Booking
        WHERE Spar_ID = ? AND Booking_Status = 'Accepted'""", [spar_id]).fetchone())


def close(db, spar_id, reason):
    db.execute("UPDATE Spar_Details SET Spar_Status = 'Cancelled', Cancel_Reason = ? WHERE Spar_ID = ?", [reason, spar_id])
    db.execute("UPDATE Spar_Booking SET Booking_Status = 'Rejected' WHERE Spar_ID = ? AND Booking_Status = 'Accepted' AND Is_Host = 0", [spar_id])


def expire(db):
    """Cancels spars that reached their start time without enough people. Runs before every read and change, so no timer is needed."""
    late = "SELECT Spar_ID FROM Spar_Details WHERE Spar_Status IS NULL AND Start_Time <= ?"
    if not db.execute(late, [clean(clock())]).fetchone():
        return
    with writing(db):
        for (spar_id,) in db.execute(late, [clean(clock())]).fetchall():
            judges, debaters = accepted(db, spar_id)
            close(db, spar_id, 'TooFewDebaters' if judges else 'NoJudge' if debaters >= MIN_DEBATERS else 'NoJudgeTooFewDebaters')


def clash(db, user, start, end, fee):
    """Why this person cannot take a spar at this time and price, or None."""
    if db.execute(f"""SELECT 1 FROM Spar_Booking b JOIN Spar_Details s USING (Spar_ID) WHERE b.{user['role']}_ID = ? AND b.Booking_Status = 'Accepted'
            AND NOT s.Spar_Status <=> 'Cancelled' AND s.Start_Time < ? AND s.End_Time > ?""", [user['id'], end, start]).fetchone():
        return 'overlap'
    if fee and user['role'] == 'Debater' and balance(db, user['id']) < held(db, user['id']) + fee:
        return 'coins'
    return None


def blocker(db, user, spar, now):
    """Why this person cannot join this spar, or None."""
    if spar['Spar_Status'] == 'Cancelled':
        return 'closed'
    if clean(now + JOIN_CLOSES) > spar['Start_Time']:
        return 'join_closed'
    judges, debaters = accepted(db, spar['Spar_ID'])
    if judges >= 1 if user['role'] == 'Judge' else debaters >= MAX_DEBATERS:
        return 'full'
    return clash(db, user, spar['Start_Time'], spar['End_Time'], spar['Fee_Coins'])


def book(db, spar_id, user, host, status, now, method=None):
    booking = next_id(db, 'Spar_Booking', 'Booking_ID', 'B', 5)
    judge, debater = (user['id'], None) if user['role'] == 'Judge' else (None, user['id'])
    db.execute('INSERT INTO Spar_Booking VALUES (?,?,?,?,?,?,?,?,NULL,NULL,NULL)', [booking, spar_id, judge, debater, host, status, clean(now), method])


def seat_and_charge(db, spar, now):
    """Gives every accepted debater without a seat the next one, and takes the fee."""
    taken = {tuple(row) for row in db.execute(
        "SELECT Team_Side, Speaker_Position FROM Spar_Booking WHERE Spar_ID = ? AND Booking_Status = 'Accepted' AND Team_Side IS NOT NULL", [spar['Spar_ID']])}
    free = iter([seat for seat in SEATS if seat not in taken])
    for row in db.execute("""SELECT Booking_ID, Debater_ID FROM Spar_Booking WHERE Spar_ID = ? AND Booking_Status = 'Accepted'
            AND Debater_ID IS NOT NULL AND Team_Side IS NULL ORDER BY Booking_ID""", [spar['Spar_ID']]).fetchall():
        db.execute('UPDATE Spar_Booking SET Team_Side = ?, Speaker_Position = ? WHERE Booking_ID = ?', [*next(free), row['Booking_ID']])
        if spar['Fee_Coins']:
            move_coins(db, row['Debater_ID'], 'Deduct', spar['Fee_Coins'], now, spar['Spar_ID'])


def moment(data, key):
    try:
        return datetime.strptime(text(data, key), '%Y-%m-%dT%H:%M')
    except ValueError:
        raise Refused('invalid') from None


def create_spar(db, user, data):
    fee_mode, language, motion_type, topic = (choice(data, k) for k in ('feeMode', 'language', 'motionType', 'motionTopic'))
    start, end, now = moment(data, 'start'), moment(data, 'end'), clock()
    if start < now + CREATE_AHEAD:
        raise Refused('too_soon')
    if not timedelta(0) < end - start <= timedelta(days=1):
        raise Refused('end_invalid')
    fee = FEE if fee_mode == 'Paid' else 0
    with writing(db):
        problem = clash(db, user, clean(start), clean(end), fee)
        if problem:
            raise Refused(problem, 409)
        spar_id = next_id(db, 'Spar_Details', 'Spar_ID', 'S', 4)
        db.execute('INSERT INTO Spar_Details VALUES (?,NULL,?,?,?,?,?,?,?,NULL,NULL)', [spar_id, fee_mode, clean(start), clean(end), fee, language, motion_type, topic])
        book(db, spar_id, user, 1, 'Accepted', now)
    return spar_id


def find_spar(db, data):
    spar = db.execute('SELECT * FROM Spar_Details WHERE Spar_ID = ?', [text(data, 'spar')]).fetchone()
    if not spar:
        raise Refused('not_found', 404)
    return spar


def join_spar(db, user, data):
    method = 'InviteLink' if data.get('invited') is True else 'Search'
    with writing(db):
        spar, now = find_spar(db, data), clock()
        if db.execute(f"SELECT 1 FROM Spar_Booking WHERE Spar_ID = ? AND {user['role']}_ID = ?", [spar['Spar_ID'], user['id']]).fetchone():
            raise Refused('joined_before', 409)
        problem = blocker(db, user, spar, now)
        if problem in ('closed', 'join_closed'):
            raise Refused(problem, 409)
        # An attempt that is full, overlapping or short of coins is kept as Rejected, so it must be saved before refusing.
        book(db, spar['Spar_ID'], user, 0, 'Rejected' if problem else 'Accepted', now, method)
        if not problem:
            judges, debaters = accepted(db, spar['Spar_ID'])
            if not spar['Spar_Status'] and judges and debaters >= MIN_DEBATERS:
                db.execute("UPDATE Spar_Details SET Spar_Status = 'Confirmed', Confirmed_At = ? WHERE Spar_ID = ?", [clean(now), spar['Spar_ID']])
                seat_and_charge(db, spar, now)
            elif spar['Spar_Status']:
                seat_and_charge(db, spar, now)
    if problem:
        raise Refused(problem, 409)
    return spar['Spar_ID']


def own_booking(db, user, spar, host):
    """The person's accepted booking in a spar that is still open."""
    row = db.execute(f"""SELECT * FROM Spar_Booking WHERE Spar_ID = ? AND {user['role']}_ID = ? AND Booking_Status = 'Accepted' AND Is_Host = ?""",
                     [spar['Spar_ID'], user['id'], host]).fetchone()
    if not row:
        raise Refused('forbidden', 403)
    if spar['Spar_Status']:
        raise Refused('not_open', 409)
    return row


def leave_spar(db, user, data):
    with writing(db):
        spar = find_spar(db, data)
        db.execute("UPDATE Spar_Booking SET Booking_Status = 'Exited' WHERE Booking_ID = ?", [own_booking(db, user, spar, 0)['Booking_ID']])
    return spar['Spar_ID']


def remove_person(db, user, data):
    with writing(db):
        spar = find_spar(db, data)
        own_booking(db, user, spar, 1)
        if not db.execute("""UPDATE Spar_Booking SET Booking_Status = 'Rejected' WHERE Spar_ID = ? AND Booking_ID = ? AND Is_Host = 0
                AND Booking_Status = 'Accepted'""", [spar['Spar_ID'], text(data, 'booking')]).rowcount:
            raise Refused('not_found', 404)
    return spar['Spar_ID']


def cancel_spar(db, user, data):
    with writing(db):
        spar = find_spar(db, data)
        own_booking(db, user, spar, 1)
        close(db, spar['Spar_ID'], 'HostCancelled')
    return spar['Spar_ID']


# Changes that need a signed-in debater or judge.
ACTIONS = {'/api/spars': create_spar, '/api/join': join_spar, '/api/leave': leave_spar, '/api/remove': remove_person, '/api/cancel': cancel_spar, '/api/top-up': top_up}


# ---------- reading ----------
def spars(db, user, everything=False):
    """Upcoming spars and the person's own, or every spar. Newest first, with the accepted people and what the
    signed-in person can do. No contact details."""
    now, people, mine = clock(), {}, {}
    wanted, args = 'SELECT Spar_ID FROM Spar_Details', []
    if not everything:
        wanted, args = f"{wanted} WHERE Start_Time > ? AND NOT Spar_Status <=> 'Cancelled'", [clean(now)]
    member = user and user['role'] != 'Admin'
    if member:
        mine = {row['Spar_ID']: {'status': row['Booking_Status'], 'host': bool(row['Is_Host'])} for row in db.execute(
            f"SELECT * FROM Spar_Booking WHERE {user['role']}_ID = ?", [user['id']])}
        if not everything:
            wanted, args = f"{wanted} UNION SELECT Spar_ID FROM Spar_Booking WHERE {user['role']}_ID = ?", [*args, user['id']]
    for row in db.execute(f'''SELECT b.Spar_ID, b.Booking_ID, b.Is_Host, b.Team_Side, b.Speaker_Position, u.Full_Name, u.Username, u.User_Type,
            COALESCE(d.Experience_Level, j.Judge_Level) AS Level
            FROM Spar_Booking b JOIN "User" u ON u.User_ID = COALESCE(b.Debater_ID, b.Judge_ID)
            LEFT JOIN Debater d ON d.Debater_ID = u.User_ID LEFT JOIN Judge j ON j.Judge_ID = u.User_ID
            WHERE b.Booking_Status = 'Accepted' AND b.Spar_ID IN ({wanted}) ORDER BY b.Is_Host DESC, b.Booking_ID''', args):
        people.setdefault(row['Spar_ID'], []).append(
            {'name': row['Full_Name'], 'username': row['Username'], 'level': row['Level'], 'type': row['User_Type'], 'host': bool(row['Is_Host']),
             'booking': row['Booking_ID'], 'side': row['Team_Side'], 'position': row['Speaker_Position']})
    return [{**dict(row), 'people': people.get(row['Spar_ID'], []), 'mine': mine.get(row['Spar_ID']),
             'blocker': blocker(db, user, row, now) if member and row['Spar_ID'] not in mine and row['Start_Time'] > clean(now) else None}
            for row in db.execute(f'SELECT * FROM Spar_Details WHERE Spar_ID IN ({wanted}) ORDER BY Start_Time DESC, Spar_ID DESC', args)]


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
    ('sparMinutes', 'SELECT TIMESTAMPDIFF(SECOND, Start_Time, End_Time) / 60 FROM Spar_Details'),
    ('visitMinutes', 'SELECT TIMESTAMPDIFF(SECOND, Visit_Start, Last_Activity_At) / 60 FROM Site_Visit'),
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
        'period': list(db.execute('SELECT MIN(Visit_Start), (SELECT MAX(Start_Time) FROM Spar_Details WHERE Start_Time <= ?) FROM Site_Visit', [clean(clock())]).fetchone()),
    }


def admin_table(db, table, query, page):
    if table not in TABLES:
        raise Refused('not_found', 404)
    columns = [c for c in db.columns(table) if c != 'Password_Hash']
    if query:
        # Searched here so that numbers and times match as they are shown, and "đ" finds "Đ" but not "d".
        found = [row for row in db.execute(f'SELECT {",".join(columns)} FROM "{table}" ORDER BY 1')
                 if any(query.lower() in str(value).lower() for value in row if value is not None)]
        total = len(found)
    else:
        total = db.execute(f'SELECT COUNT(*) FROM "{table}"').fetchone()[0]
    pages = max(1, -(-total // PAGE))
    page = min(max(1, page), pages)
    start = (page - 1) * PAGE
    rows = found[start:start + PAGE] if query else db.execute(
        f'SELECT {",".join(columns)} FROM "{table}" ORDER BY 1 LIMIT {PAGE} OFFSET {start}').fetchall()
    return {'columns': columns, 'rows': [list(r) for r in rows], 'total': total, 'page': page, 'pages': pages}


# ---------- web ----------
class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        self.answer(self.get)

    def do_POST(self):
        self.answer(self.post)

    def answer(self, action):
        self.new_cookie = None
        try:
            # Another website must not reach this server by pointing its own name at 127.0.0.1. Vercel only passes on its own site names.
            if not HOSTED and self.headers.get('Host', '').rsplit(':', 1)[0] not in ('localhost', '127.0.0.1'):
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
        with closing(connect()) as db:
            user = signed_in(db, self.token())
            if path == '/api/me':
                return self.send(200, profile(db, user))
            expire(db)
            if path == '/api/spars':
                return self.send(200, spars(db, user, everything=parse_qs(url.query).get('all') == ['1']))
            if path == '/api/wallet':
                return self.send(200, wallet(db, user))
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
            with closing(connect()) as db:
                end_session(db, self.token())
            self.set_cookie('', '; Max-Age=0')
            return self.send(200, None)
        if url.path in ACTIONS:
            with closing(connect()) as db:
                user = signed_in(db, self.token())
                if not user:
                    raise Refused('signin', 401)
                if user['role'] == 'Admin':
                    raise Refused('forbidden', 403)
                expire(db)
                spar = ACTIONS[url.path](db, user, data)
                return self.send(200, {'spar': spar, 'me': profile(db, user)})
        action = {'/api/register': register, '/api/login': login}.get(url.path)
        if not action:
            raise Refused('not_found', 404)
        with closing(connect()) as db:
            user = action(db, data)
            shown = profile(db, user)
            end_session(db, self.token())
            self.set_cookie(start_session(db, user))
        self.send(200, shown)

    def set_cookie(self, token, more=''):
        self.new_cookie = f'session={token}; Path=/; HttpOnly; SameSite=Strict{"; Secure" if HOSTED else ""}{more}'

    def token(self):
        # Other sites on localhost share their cookies with this one. SimpleCookie gives up at the first one it cannot read.
        cookie = re.search(r'(?:^|;)\s*session=([\w-]+)', self.headers.get('Cookie', ''))
        return cookie[1] if cookie else None

    def static(self, path):
        # Only the site's own files: never the database, the source or .git.
        file = (PUBLIC / ('index.html' if path == '/' else path.lstrip('/'))).resolve()
        if not file.is_relative_to(PUBLIC) or not file.is_file():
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
    parser.add_argument('--create-tables', action='store_true', help='make the empty tables')
    parser.add_argument('--import', dest='source', metavar='SOURCE', help='Google Sheet link, .xlsx file or old debatiom.db to fill the database from')
    parser.add_argument('--create-admin', action='store_true')
    parser.add_argument('--port', type=int, default=8000)
    args = parser.parse_args()
    try:
        db = connect()
    except (RuntimeError, pymysql.MySQLError) as error:
        sys.exit(f'Cannot open the database: {error}')
    with closing(db):
        if args.source:
            return import_source(db, args.source)
        ready = db.execute("SHOW TABLES LIKE 'Session'").fetchone()
        if args.create_tables:
            if ready:
                sys.exit('The tables are already there. Nothing was changed.')
            create_tables(db)
            return print('Tables created. Next: python3 server.py --create-admin')
        if not ready:
            sys.exit('This database has no tables yet. Make them first: python3 server.py --create-tables')
        if args.create_admin:
            try:
                create_admin(db, input('Admin username: ').strip(), getpass.getpass('Password (8+ characters, not shown): '))
            except ValueError as error:
                sys.exit(str(error))
            return print('Admin created. Sign in on the normal sign-in page with this username.')
    if not bcrypt:
        print('Accounts imported from the sheet cannot sign in until you run: python3 -m pip install bcrypt')
    server = ThreadingHTTPServer(('127.0.0.1', args.port), Handler)
    print(f'Debatiom is running at http://localhost:{args.port}  (Ctrl+C to stop)')
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass


if __name__ == '__main__':
    main()
