"""python3 -m unittest: sign-up, sign-in, the ERD's rules and who may read what. Uses a temporary database."""
import http.client
import json
import sqlite3
import tempfile
import threading
import unittest
from contextlib import closing
from pathlib import Path

import server

DEBATER = {'role': 'Debater', 'fullName': 'Test Debater', 'username': 'test_debater', 'email': 'debater@example.com', 'password': 'test-pass-1',
           'city': 'Hue', 'institution': 'High School', 'experience': 'Novice', 'channel': 'Google'}
JUDGE = {'role': 'Judge', 'fullName': 'Test Judge', 'username': 'test_judge', 'email': 'judge@example.com', 'password': 'test-pass-2',
         'city': 'Other', 'judgeLevel': 'National', 'years': '4'}


class ServerTest(unittest.TestCase):
    def setUp(self):
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        real, server.DB = server.DB, Path(folder.name) / 'test.db'
        self.addCleanup(setattr, server, 'DB', real)
        self.db = server.connect()
        self.addCleanup(self.db.close)
        self.db.executescript((server.ROOT / 'schema.sql').read_text())
        self.web = server.ThreadingHTTPServer(('127.0.0.1', 0), server.Handler)
        threading.Thread(target=self.web.serve_forever, daemon=True).start()
        self.addCleanup(self.web.server_close)
        self.addCleanup(self.web.shutdown)
        server.Handler.log_message = lambda *a: None

    def call(self, method, path, body=None, cookie='', **headers):
        with closing(http.client.HTTPConnection('localhost', self.web.server_port)) as c:
            c.request(method, path, None if body is None else json.dumps(body), {'Content-Type': 'application/json', 'Cookie': cookie, **headers})
            r = c.getresponse()
            data = r.read()
            self.cookie = (r.getheader('Set-Cookie') or '').split(';')[0]
            return r.status, json.loads(data) if 'json' in r.getheader('Content-Type') else data

    def test_sign_up_fills_user_and_one_subtype(self):
        self.assertEqual(self.call('POST', '/api/register', DEBATER)[1], {'id': 'D0001', 'name': 'Test Debater', 'role': 'Debater'})
        self.assertEqual(self.call('POST', '/api/register', JUDGE)[1]['id'], 'J0001')
        self.assertEqual(tuple(self.db.execute('SELECT * FROM Debater').fetchone()), ('D0001', 'High School', 0, 'Novice', 'Google'))
        self.assertEqual(tuple(self.db.execute('SELECT * FROM Judge').fetchone()), ('J0001', 'National', 4))
        self.assertNotIn('test-pass', self.db.execute('SELECT Password_Hash FROM "User"').fetchone()[0])

    def test_sign_up_refuses_bad_input_and_saves_nothing(self):
        for change, code in [({'role': 'Admin'}, 'invalid'), ({'role': None}, 'invalid'), ({'password': 'short'}, 'invalid'), ({'city': 'Atlantis'}, 'invalid'),
                             ({'email': 'nope'}, 'email_invalid'), ({'username': 'a b c'}, 'username_invalid'), ({'channel': None}, 'invalid')]:
            self.assertEqual(self.call('POST', '/api/register', {**DEBATER, **change}), (400, {'error': code}), change)
        self.assertEqual(self.call('POST', '/api/register', {**JUDGE, 'years': '-1'})[1]['error'], 'years_invalid')
        self.assertEqual(self.db.execute('SELECT COUNT(*) FROM "User"').fetchone()[0], 0)

    def test_username_and_email_are_unique_whatever_the_case(self):
        self.call('POST', '/api/register', DEBATER)
        self.assertEqual(self.call('POST', '/api/register', {**JUDGE, 'username': 'TEST_debater'}), (409, {'error': 'username_taken'}))
        self.assertEqual(self.call('POST', '/api/register', {**JUDGE, 'email': 'Debater@Example.com'}), (409, {'error': 'email_taken'}))

    def test_sign_in_and_out(self):
        self.call('POST', '/api/register', DEBATER)
        self.assertEqual(self.call('POST', '/api/login', {'email': DEBATER['email'], 'password': 'wrong-pass'}), (401, {'error': 'bad_login'}))
        self.assertEqual(self.call('POST', '/api/login', {'email': DEBATER['email'], 'password': DEBATER['password']})[0], 200)
        cookie = self.cookie
        self.assertEqual(self.call('GET', '/api/me', cookie=cookie)[1]['role'], 'Debater')
        self.call('POST', '/api/logout', {}, cookie)
        self.assertIsNone(self.call('GET', '/api/me', cookie=cookie)[1])

    def test_only_admins_read_the_tables_and_never_see_hashes(self):
        self.call('POST', '/api/register', DEBATER)
        self.assertEqual(self.call('GET', '/api/admin/User', cookie=self.cookie)[0], 403)
        self.assertEqual(self.call('GET', '/api/admin/User')[0], 403)
        server.create_admin(self.db, 'test_admin', 'test-pass-3')
        self.call('POST', '/api/login', {'email': 'test_admin', 'password': 'test-pass-3'})
        admin = self.cookie
        for table in server.TABLES:
            self.assertEqual(self.call('GET', f'/api/admin/{table}', cookie=admin)[0], 200, table)
        status, found = self.call('GET', '/api/admin/User?q=DEBATER@&page=99', cookie=admin)
        self.assertEqual((found['total'], found['page']), (1, 1))
        self.assertNotIn('Password_Hash', found['columns'])
        self.assertEqual(self.call('GET', '/api/admin/Admin', cookie=admin)[0], 404)

    def test_private_files_and_foreign_hosts_are_refused(self):
        self.assertEqual(self.call('GET', '/')[0], 200)
        for path in ('/debatiom.db', '/server.py', '/js/../server.py', '/js/%2e%2e/server.py', '/.git/config'):
            self.assertEqual(self.call('GET', path)[0], 404, path)
        self.assertEqual(self.call('GET', '/api/stats', Host='evil.example')[0], 403)
        self.assertEqual(self.call('POST', '/api/login', {}, **{'Content-Type': 'text/plain'})[0], 415)

    def test_database_enforces_the_erd_rules(self):
        for person in (DEBATER, {**DEBATER, 'username': 'second', 'email': 'second@example.com'}, JUDGE):
            self.call('POST', '/api/register', person)
        self.db.execute("INSERT INTO Spar_Details VALUES ('S1','Confirmed','Free','2026-01-01 10:00:00','2026-01-01 11:00:00',0,'English','Prepared','Society',NULL,NULL)")
        booking = 'INSERT INTO Spar_Booking VALUES (?,?,?,?,?,?,?,?,?,?,?)'
        now = '2026-01-01 09:00:00'
        self.db.execute(booking, ['B1', 'S1', None, 'D0001', 1, 'Accepted', now, None, 'Proposition', 1, None])
        for why, row in {
            'both people': ['B2', 'S1', 'J0001', 'D0002', 0, 'Accepted', now, None, None, None, None],
            'nobody': ['B2', 'S1', None, None, 0, 'Accepted', now, None, None, None, None],
            'same debater twice': ['B2', 'S1', None, 'D0001', 0, 'Rejected', now, None, None, None, None],
            'second host': ['B2', 'S1', 'J0001', None, 1, 'Accepted', now, None, None, None, None],
            'seat taken': ['B2', 'S1', None, 'D0002', 0, 'Accepted', now, None, 'Proposition', 1, None],
            'unknown spar': ['B2', 'S9', None, 'D0002', 0, 'Accepted', now, None, None, None, None],
        }.items():
            with self.subTest(why), self.assertRaises(sqlite3.IntegrityError):
                self.db.execute(booking, row)
        self.db.execute(booking, ['B2', 'S1', None, 'D0002', 0, 'Rejected', now, None, 'Proposition', 1, None])  # only accepted seats clash
        with self.assertRaises(sqlite3.IntegrityError):
            self.db.execute("INSERT INTO Judge VALUES ('D0001', 'National', 3)")
        with self.assertRaises(sqlite3.IntegrityError):
            self.db.execute("UPDATE \"User\" SET User_Type = 'Judge' WHERE User_ID = 'D0001'")


if __name__ == '__main__':
    unittest.main()
