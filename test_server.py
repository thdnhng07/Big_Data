"""python3 -m unittest: sign-up, sign-in, the ERD's rules, spar rooms, coins and who may read what. 
Runs on a temporary MySQL server of its own, so MySQL must be installed. To use a running one: TEST_DATABASE_URL=mysql://user:password@127.0.0.1:3306"""
import ast
import http.client
import json
import os
import re
import secrets
import shutil
import socket
import sqlite3
import subprocess
import tempfile
import threading
import time
import unittest
from unittest import mock
from contextlib import closing
from datetime import datetime, timedelta
from pathlib import Path

import server

MySQLError = server.pymysql.MySQLError
MYSQL = os.environ.get('TEST_DATABASE_URL')

DEBATER = {'role': 'Debater', 'fullName': 'Test Debater', 'username': 'test_debater', 'email': 'debater@example.com', 'password': 'test-pass-1',
           'city': 'Hue', 'institution': 'High School', 'experience': 'Novice', 'channel': 'Google'}
JUDGE = {'role': 'Judge', 'fullName': 'Test Judge', 'username': 'test_judge', 'email': 'judge@example.com', 'password': 'test-pass-2',
         'city': 'Other', 'judgeLevel': 'National', 'years': '4'}


def setUpModule():
    global MYSQL
    if MYSQL:
        return
    program = shutil.which('mysqld', path=f'/usr/local/mysql/bin:/opt/homebrew/bin:{os.environ["PATH"]}')
    if not program:
        raise unittest.SkipTest('MySQL is not installed')
    folder = tempfile.TemporaryDirectory(prefix='my', dir='/tmp')  # a socket's path must be short
    unittest.addModuleCleanup(folder.cleanup)
    base = [program, '--no-defaults', f'--datadir={folder.name}/data', f'--log-error={folder.name}/log']
    subprocess.run([*base, '--initialize-insecure'], check=True)
    with socket.create_server(('127.0.0.1', 0)) as free:
        port = free.getsockname()[1]
    process = subprocess.Popen([*base, '--bind-address=127.0.0.1', f'--port={port}', f'--socket={folder.name}/s', '--mysqlx=OFF', '--skip-log-bin',
                                '--innodb-flush-log-at-trx-commit=0'])
    unittest.addModuleCleanup(process.wait)
    unittest.addModuleCleanup(process.terminate)
    MYSQL = f'mysql://root@127.0.0.1:{port}'
    for _ in range(300):
        try:
            return socket.create_connection(('127.0.0.1', port)).close()
        except OSError:
            time.sleep(.1)
    raise RuntimeError('the temporary MySQL server did not start')


class ServerTest(unittest.TestCase):
    def setUp(self):
        name = f'debatiom_test_{secrets.token_hex(6)}'
        # Always a new test database, so the tests can never reach the real one.
        patch = mock.patch.multiple(server, DATABASE_URL=f'{MYSQL}/', HOSTED=False)
        patch.start()
        self.addCleanup(patch.stop)
        self.db = server.connect()
        self.addCleanup(self.db.close)
        self.db.execute(f'CREATE DATABASE {name}')
        self.addCleanup(self.db.execute, f'DROP DATABASE {name}')
        self.db.execute(f'USE {name}')
        server.DATABASE_URL = f'{MYSQL}/{name}'
        server.create_tables(self.db)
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
        self.assertEqual(self.call('POST', '/api/register', DEBATER)[1], {'id': 'D0001', 'name': 'Test Debater', 'role': 'Debater', 'balance': 0})
        self.assertEqual(self.call('POST', '/api/register', JUDGE)[1]['id'], 'J0001')
        self.assertEqual(tuple(self.db.execute('SELECT * FROM Debater').fetchone()), ('D0001', 'High School', 0, 'Novice', 'Google'))
        self.assertEqual(tuple(self.db.execute('SELECT * FROM Judge').fetchone()), ('J0001', 'National', 4))
        self.assertNotIn('test-pass', self.db.execute('SELECT Password_Hash FROM "User"').fetchone()[0])

    def test_sign_up_refuses_bad_input_and_saves_nothing(self):
        for change, code in [({'role': 'Admin'}, 'invalid'), ({'role': None}, 'invalid'), ({'password': 'short'}, 'invalid'), ({'city': 'Atlantis'}, 'invalid'),
                             ({'email': 'nope'}, 'email_invalid'), ({'username': 'a b c'}, 'username_invalid'), ({'username': 'Đạt_test'}, 'username_invalid'), ({'channel': None}, 'invalid')]:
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
        for other in ('prefs={"a":1}; ', 'a/b=1; ', 'my_session=x; '):  # cookies of other sites on localhost
            self.assertEqual(self.call('GET', '/api/me', cookie=other + cookie)[1]['role'], 'Debater', other)
        self.call('POST', '/api/logout', {}, cookie)
        self.assertIsNone(self.call('GET', '/api/me', cookie=cookie)[1])
        self.assertEqual(self.db.execute('SELECT COUNT(*) FROM Session').fetchone()[0], 1)  # the one from signing up stays

    def test_sign_ins_are_saved_hashed_and_end(self):
        self.call('POST', '/api/register', DEBATER)
        token = self.cookie.removeprefix('session=')
        saved = tuple(self.db.execute('SELECT * FROM Session').fetchone())
        self.assertNotIn(token, saved)
        self.assertEqual(saved[1:3], ('D0001', None))
        self.assertIsNone(self.call('GET', '/api/me', cookie=f'session={saved[0]}')[1])  # the saved hash is no key
        self.at(days=6)
        self.assertEqual(self.call('GET', '/api/me', cookie=f'session={token}')[1]['id'], 'D0001')
        self.at(days=8)
        self.assertIsNone(self.call('GET', '/api/me', cookie=f'session={token}')[1])

    def test_hosted_on_vercel(self):
        with mock.patch.object(server, 'HOSTED', True):
            self.assertEqual(self.call('POST', '/api/register', DEBATER, Host='debatiom.vercel.app')[0], 200)  # not only localhost
            for url, problem in (('', 'is not set'), ('mysql://root:secret-pass@mysql.railway.internal:3306/railway', 'MYSQL_PUBLIC_URL')):
                with mock.patch.object(server, 'DATABASE_URL', url), self.assertRaisesRegex(RuntimeError, problem) as caught:
                    server.connect()
                self.assertNotIn('secret-pass', str(caught.exception))
        self.assertLess(abs(server.clock() - (datetime.now(server.timezone.utc).replace(tzinfo=None) + timedelta(hours=7))), timedelta(seconds=5))

    def test_a_failed_change_is_undone_and_frees_the_lock(self):
        with self.assertRaises(ZeroDivisionError), server.writing(self.db):
            self.db.execute("INSERT INTO Admin VALUES ('boss', 'x')")
            1 / 0
        self.assertEqual(self.rows('SELECT COUNT(*) FROM Admin'), [(0,)])
        self.assertEqual(self.call('POST', '/api/register', DEBATER)[0], 200)

    @unittest.skipUnless(server.bcrypt, 'needs bcrypt')
    def test_imported_accounts_sign_in_with_their_bcrypt_password(self):
        self.call('POST', '/api/register', DEBATER)
        for password in ['sheet-pass', 'mật khẩu ' * 12]:
            stored = server.bcrypt.hashpw(password.encode()[:72], server.bcrypt.gensalt(4)).decode()
            self.db.execute('UPDATE "User" SET Password_Hash = ?', [stored])
            for typed, status in [(password, 200), ('wrong-pass', 401), (stored, 401)]:
                self.assertEqual(self.call('POST', '/api/login', {'email': DEBATER['username'], 'password': typed})[0], status)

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
        self.db.execute("UPDATE \"User\" SET Full_Name = 'Đặng Ánh'")
        self.assertEqual(self.call('GET', '/api/admin/User?q=%C4%91%E1%BA%B7ng%20%C3%A1nh', cookie=admin)[1]['total'], 1)  # "đặng ánh"

    def test_private_files_and_foreign_hosts_are_refused(self):
        self.assertEqual(self.call('GET', '/')[0], 200)
        for path in ('/debatiom.db', '/server.py', '/../server.py', '/js/../../server.py', '/js/%2e%2e/%2e%2e/server.py', '/.git/config'):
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
            with self.subTest(why), self.assertRaises(MySQLError):
                self.db.execute(booking, row)
        self.db.execute(booking, ['B2', 'S1', None, 'D0002', 0, 'Rejected', now, None, 'Proposition', 1, None])  # only accepted seats clash
        with self.assertRaises(MySQLError):
            self.db.execute("INSERT INTO Judge VALUES ('D0001', 'National', 3)")
        with self.assertRaises(MySQLError):
            self.db.execute("UPDATE \"User\" SET User_Type = 'Judge' WHERE User_ID = 'D0001'")


    # ---------- spar rooms and coins ----------
    def sign_in(self, token, user=None, admin=None, expires='2999-01-01 00:00:00'):
        self.db.execute('INSERT INTO Session VALUES (?,?,?,?)', [server.token_hash(token), user, admin, expires])

    def people(self, debaters, judges=1):
        """Signed-in cookies: d1, d2, ... and j1, ... Signing up is slow on purpose, so these skip the password."""
        out = {}
        for role, letter, count, extra in (('Debater', 'D', debaters, ['High School', 0, 'Novice', 'Google']), ('Judge', 'J', judges, ['National', 4])):
            for n in range(1, count + 1):
                key, user = f'{letter.lower()}{n}', f'{letter}{n:04d}'
                self.db.execute('INSERT INTO "User" VALUES (?,?,?,?,?,?,?,?)', [user, key, key, f'{key}@example.com', 'x', role, 'Hue', '2026-01-01 00:00:00'])
                self.db.execute(f'INSERT INTO {role} VALUES ({",".join("?" * (len(extra) + 1))})', [user, *extra])
                self.sign_in(key, user)
                out[key] = f'session={key}'
        return out

    def at(self, **later):
        """Moves the server's clock."""
        class Clock(datetime):
            @classmethod
            def now(cls, tz=None):
                real = datetime.now(tz) + timedelta(**later)
                return cls(*real.timetuple()[:6])
        self.addCleanup(setattr, server, 'datetime', server.datetime)
        server.datetime = Clock

    def room(self, cookie, fee='Free', start=5, hours=2, **change):
        begin = server.clock() + timedelta(hours=start)
        return self.call('POST', '/api/spars', {'feeMode': fee, 'language': 'English', 'motionType': 'Prepared', 'motionTopic': 'Society',
                         'start': f'{begin:%Y-%m-%dT%H:%M}', 'end': f'{begin + timedelta(hours=hours):%Y-%m-%dT%H:%M}', **change}, cookie)

    def act(self, action, cookie, spar='S0001', **more):
        status, body = self.call('POST', f'/api/{action}', {'spar': spar, **more}, cookie)
        return body.get('error') or status

    def rows(self, sql, *args):
        return [tuple(r) for r in self.db.execute(sql, args)]

    def test_creating_a_spar_makes_its_creator_the_host(self):
        who = self.people(1)
        self.assertEqual(self.room(who['j1'], 'Paid')[1]['spar'], 'S0001')  # judges need no coins
        self.assertEqual(self.rows('SELECT Spar_Status, Fee_Mode, Fee_Coins FROM Spar_Details'), [(None, 'Paid', 59)])
        self.assertEqual(self.rows('SELECT Judge_ID, Debater_ID, Is_Host, Booking_Status, Join_Method FROM Spar_Booking'), [('J0001', None, 1, 'Accepted', None)])
        self.assertEqual(self.room(who['d1'], start=1.9)[1]['error'], 'too_soon')
        self.assertEqual(self.room(who['d1'], hours=0)[1]['error'], 'end_invalid')
        self.assertEqual(self.room(who['d1'], hours=-1)[1]['error'], 'end_invalid')
        self.assertEqual(self.room(who['d1'], language='Klingon')[1]['error'], 'invalid')
        self.assertEqual(self.room(who['d1'], end='soon')[1]['error'], 'invalid')
        self.assertEqual(self.room(who['d1'], 'Paid')[1]['error'], 'coins')
        self.assertEqual(self.room('')[0], 401)
        self.assertEqual(self.rows('SELECT COUNT(*) FROM Spar_Details'), [(1,)])

    def test_admins_cannot_take_part(self):
        self.people(0)
        self.db.execute("INSERT INTO Admin VALUES ('boss', 'x')")
        self.sign_in('boss', admin='boss')
        self.assertEqual(self.room('session=boss')[0], 403)
        self.assertEqual(self.act('join', 'session=boss'), 'forbidden')
        self.assertEqual(self.call('POST', '/api/top-up', {'coins': 50, 'method': 'BankApp'}, 'session=boss')[0], 403)

    def test_top_up_adds_coins_and_is_recorded(self):
        who = self.people(2)
        for coins in (50, 100, 200, 500):
            self.assertEqual(self.call('POST', '/api/top-up', {'coins': coins, 'method': 'EWallet'}, who['d1'])[0], 200)
        self.assertEqual(self.call('GET', '/api/me', cookie=who['d1'])[1]['balance'], 850)
        self.assertEqual(self.rows('SELECT Transaction_ID, Amount, Current_Balance, Amount_VND FROM "Transaction"'),
                         [('T00001', 50, 50, 50000), ('T00002', 100, 150, 100000), ('T00003', 200, 350, 200000), ('T00004', 500, 850, 500000)])
        self.assertRegex(self.rows('SELECT Payment_Reference FROM "Transaction"')[3][0], r'^DEMO[0-9]{6}0004$')
        for bad in (-50, 0, 51, 1000, 50.0, True, '50', None):
            self.assertEqual(self.call('POST', '/api/top-up', {'coins': bad, 'method': 'BankApp'}, who['d1'])[0], 400, bad)
        self.assertEqual(self.call('POST', '/api/top-up', {'coins': 50, 'method': 'Cash'}, who['d1'])[0], 400)
        self.assertEqual(self.call('POST', '/api/top-up', {'coins': 50, 'method': 'BankApp'}, who['j1'])[0], 403)
        self.assertEqual(self.call('GET', '/api/wallet', cookie=who['j1'])[0], 403)
        self.assertEqual(self.call('GET', '/api/wallet')[0], 403)
        self.assertEqual(len(self.call('GET', '/api/wallet', cookie=who['d1'])[1]['transactions']), 4)
        self.assertEqual(self.call('GET', '/api/wallet', cookie=who['d2'])[1], {'balance': 0, 'held': 0, 'transactions': []})  # only your own

    def fund(self, who, coins=100):
        for key, cookie in who.items():
            if key[0] == 'd':
                self.call('POST', '/api/top-up', {'coins': coins, 'method': 'BankApp'}, cookie)

    def test_a_paid_spar_confirms_with_a_judge_and_four_debaters_and_charges_them(self):
        who = self.people(7, 2)
        self.fund(who)
        self.room(who['d1'], 'Paid')
        for key in ('d2', 'd3', 'd4'):
            self.assertEqual(self.act('join', who[key]), 200)
        self.assertEqual(self.call('GET', '/api/me', cookie=who['d1'])[1]['balance'], 100)  # nobody pays before it is confirmed
        self.assertEqual(self.act('join', who['j1'], invited=True), 200)
        self.assertEqual(self.rows("SELECT Spar_Status, Confirmed_At IS NOT NULL FROM Spar_Details"), [('Confirmed', 1)])
        self.assertEqual(self.rows("SELECT DISTINCT Debater_ID, Spar_ID, Amount, Current_Balance FROM \"Transaction\" WHERE Transaction_Type = 'Deduct' ORDER BY 1"),
                         [(f'D000{n}', 'S0001', 59, 41) for n in (1, 2, 3, 4)])
        self.assertEqual(self.act('join', who['j2']), 'full')
        self.assertEqual(self.act('join', who['d5']), 200)
        self.assertEqual(self.call('GET', '/api/me', cookie=who['d5'])[1]['balance'], 41)  # late joiners pay at once
        self.assertEqual(self.act('join', who['d6']), 200)
        self.assertEqual(self.act('join', who['d7']), 'full')
        self.assertEqual(self.call('GET', '/api/me', cookie=who['d7'])[1]['balance'], 100)
        self.assertEqual(self.rows("SELECT Debater_ID, Team_Side, Speaker_Position FROM Spar_Booking WHERE Debater_ID IS NOT NULL AND Booking_Status = 'Accepted' ORDER BY 1"),
                         [('D0001', 'Proposition', 1), ('D0002', 'Opposition', 1), ('D0003', 'Proposition', 2), ('D0004', 'Opposition', 2), ('D0005', 'Proposition', 3), ('D0006', 'Opposition', 3)])
        self.assertEqual(self.rows("SELECT Booking_Status, Join_Method FROM Spar_Booking WHERE Judge_ID IS NOT NULL ORDER BY 1"), [('Accepted', 'InviteLink'), ('Rejected', 'Search')])
        # Confirmed is final.
        booking = self.rows("SELECT Booking_ID FROM Spar_Booking WHERE Debater_ID = 'D0002'")[0][0]
        self.assertEqual(self.act('leave', who['d2']), 'not_open')
        self.assertEqual(self.act('cancel', who['d1']), 'not_open')
        self.assertEqual(self.act('remove', who['d1'], booking=booking), 'not_open')
        # Balances always match the records.
        self.assertEqual(self.rows("""SELECT COUNT(*) FROM Debater d WHERE Current_Balance <>
            (SELECT SUM(CASE Transaction_Type WHEN 'Top_Up' THEN Amount ELSE -Amount END) FROM "Transaction" t WHERE t.Debater_ID = d.Debater_ID)"""), [(0,)])

    def test_coins_are_held_for_every_open_paid_spar(self):
        who = self.people(1)
        self.fund(who)
        self.assertEqual(self.room(who['d1'], 'Paid', start=5)[0], 200)
        self.assertEqual(self.room(who['d1'], 'Paid', start=10)[1]['error'], 'coins')  # 100 is less than 2 x 59
        self.assertEqual(self.room(who['d1'], 'Free', start=10)[0], 200)
        self.assertEqual(self.call('GET', '/api/wallet', cookie=who['d1'])[1]['held'], 59)
        self.act('cancel', who['d1'])
        self.assertEqual(self.room(who['d1'], 'Paid', start=15)[0], 200)

    def test_a_refused_join_is_recorded_once(self):
        who = self.people(2)
        self.room(who['d1'], start=5)
        self.room(who['j1'], start=6)
        self.room(who['j1'], 'Paid', start=10)
        self.assertEqual(self.act('join', who['d1'], 'S0002'), 'overlap')
        self.assertEqual(self.act('join', who['d1'], 'S0003'), 'coins')
        self.assertEqual(self.act('join', who['d1'], 'S0003'), 'joined_before')
        self.assertEqual(self.act('join', who['d1'], 'S0001'), 'joined_before')
        self.assertEqual(self.act('join', who['d1'], 'S0009'), 'not_found')
        self.assertEqual(self.rows("SELECT Spar_ID, Booking_Status FROM Spar_Booking WHERE Debater_ID = 'D0001' ORDER BY 1"), [('S0001', 'Accepted'), ('S0002', 'Rejected'), ('S0003', 'Rejected')])
        self.assertEqual(self.room(who['d1'], start=8, hours=1)[0], 200)  # a rejected booking does not block the time
        self.assertEqual(self.room(who['d2'], start=5)[0], 200)
        self.assertEqual(self.room(who['d2'], start=7.5)[0], 200)

    def test_members_leave_and_hosts_remove_or_cancel(self):
        who = self.people(4)
        self.room(who['d1'])
        for key in ('d2', 'd3', 'd4'):
            self.act('join', who[key])
        self.assertEqual(self.act('leave', who['d2']), 200)
        self.assertEqual(self.act('join', who['d2']), 'joined_before')
        self.assertEqual(self.act('leave', who['d1']), 'forbidden')  # the host cancels instead
        self.assertEqual(self.act('cancel', who['d3']), 'forbidden')
        booking = dict(self.rows('SELECT Debater_ID, Booking_ID FROM Spar_Booking'))
        self.assertEqual(self.act('remove', who['d3'], booking=booking['D0004']), 'forbidden')
        self.assertEqual(self.act('remove', who['d1'], booking=booking['D0001']), 'not_found')
        self.assertEqual(self.act('remove', who['d1'], booking=booking['D0003']), 200)
        self.assertEqual(self.act('cancel', who['d1']), 200)
        self.assertEqual(self.act('join', who['j1']), 'closed')
        self.assertEqual(self.rows('SELECT Booking_Status FROM Spar_Booking ORDER BY Booking_ID'), [('Accepted',), ('Exited',), ('Rejected',), ('Rejected',)])
        self.assertEqual(self.rows('SELECT Spar_Status, Cancel_Reason FROM Spar_Details'), [('Cancelled', 'HostCancelled')])
        self.assertEqual(self.room(who['d1'])[0], 200)  # a cancelled spar frees the time

    def test_joining_closes_and_open_spars_are_cancelled_at_their_start(self):
        who = self.people(5)
        self.room(who['d1'])
        self.at(hours=4, minutes=50)
        self.assertEqual(self.act('join', who['d2']), 'join_closed')
        self.at(hours=5, minutes=1)
        self.assertEqual(self.call('GET', '/api/spars')[1], [])
        spar = self.call('GET', '/api/spars?all=1')[1][0]
        self.assertEqual((spar['Spar_Status'], spar['Cancel_Reason']), ('Cancelled', 'NoJudgeTooFewDebaters'))

    def test_the_list_says_what_each_person_can_do(self):
        who = self.people(2)
        self.room(who['j1'], 'Paid')
        see = lambda key: next((s['blocker'], s['mine']) for s in self.call('GET', '/api/spars', cookie=who.get(key, ''))[1])
        self.assertEqual(see('d1'), ('coins', None))
        self.assertEqual(see('j1'), (None, {'status': 'Accepted', 'host': True}))
        self.assertEqual(see('guest'), (None, None))
        self.fund(who)
        self.assertEqual(see('d1'), (None, None))

    def test_past_spars_are_only_sent_to_their_members_or_on_request(self):
        who = self.people(2)
        self.db.execute("INSERT INTO Spar_Details VALUES ('S0001','Confirmed','Free','2026-01-01 10:00:00','2026-01-01 11:00:00',0,'English','Prepared','Society',NULL,NULL)")
        self.db.execute("INSERT INTO Spar_Booking VALUES ('B00001','S0001',NULL,'D0001',1,'Accepted','2026-01-01 09:00:00',NULL,NULL,NULL,NULL)")
        self.room(who['j1'], start=5)
        self.room(who['d2'], start=10)
        self.act('cancel', who['d2'], 'S0003')
        see = lambda key, query='': [(s['Spar_ID'], len(s['people'])) for s in self.call('GET', '/api/spars' + query, cookie=who.get(key, ''))[1]]
        self.assertEqual(see('guest'), [('S0002', 1)])
        self.assertEqual(see('d1'), [('S0002', 1), ('S0001', 1)])
        self.assertEqual(see('d2'), [('S0003', 1), ('S0002', 1)])
        for query in ('?all=1', '?all=1&path=spars'):  # the rewrite in vercel.json adds the path
            self.assertEqual(see('guest', query), [('S0003', 1), ('S0002', 1), ('S0001', 1)])

    def test_two_people_cannot_take_the_last_seat(self):
        who = self.people(9, 0)
        self.room(who['d1'])
        results = []
        threads = [threading.Thread(target=lambda c=who[f'd{n}']: results.append(self.act('join', c))) for n in range(2, 10)]
        [th.start() for th in threads], [th.join() for th in threads]
        self.assertEqual(sorted(map(str, results)), ['200'] * 5 + ['full'] * 3)

    # ---------- import ----------
    def sheets(self):
        sheets = {table: [self.db.columns(table)] for table in server.TABLES}
        sheets['User'].append(['D0001', 'Test Debater', 'test_debater', 'debater@example.com', 'x', 'Debater', 'Hue', datetime(2026, 1, 1, 8)])
        sheets['Debater'].append(['D0001', 'High School', 50.0, 'Novice', 'Google'])
        sheets['Transaction'].append(['T00001', 'D0001', None, 'Top_Up', 50, 50, '2026-01-01 09:00:00', 50000, 'BankApp', 'PAY1'])
        return sheets

    def test_import_saves_every_value_in_its_column(self):
        sheets = self.sheets()
        sheets['Transaction'] = [row + [None, ''] for row in sheets['Transaction']] + [[None] * 12]  # blank cells around the data
        server.import_rows(self.db, sheets)
        self.assertEqual(self.rows('SELECT Registered_At, Current_Balance FROM "User" JOIN Debater ON User_ID = Debater_ID'), [('2026-01-01 08:00:00', 50)])
        self.assertEqual(self.rows('SELECT * FROM "Transaction"'), [('T00001', 'D0001', None, 'Top_Up', 50, 50, '2026-01-01 09:00:00', 50000, 'BankApp', 'PAY1')])

    def test_import_refuses_a_wrong_sheet_and_saves_nothing(self):
        def blank_column(s): s['Transaction'] = [row[:7] + [None] + row[7:] for row in s['Transaction']]
        def extra_column(s): s['Transaction'][0].append('Notes')
        def missing_tab(s): del s['Site_Visit']
        def no_subtype(s): s['User'].append(['D0002', 'B', 'second', 'b@example.com', 'x', 'Debater', 'Hue', '2026-01-01 08:00:00'])
        def no_host(s): s['Spar_Details'].append(['S0001', None, 'Free', '2026-01-01 10:00:00', '2026-01-01 11:00:00', 0, 'English', 'Prepared', 'Society', None, None])
        for spoil in (blank_column, extra_column, missing_tab, no_subtype, no_host):
            sheets = self.sheets()
            spoil(sheets)
            with self.subTest(spoil.__name__):
                with self.assertRaises(ValueError):
                    server.import_rows(self.db, sheets)
                self.assertEqual(self.rows('SELECT COUNT(*) FROM "User"'), [(0,)])

    def test_import_reads_an_old_sqlite_file_once(self):
        with tempfile.TemporaryDirectory() as folder:
            file = f'{folder}/debatiom.db'
            old = sqlite3.connect(file)
            for table, (header, *rows) in {**self.sheets(), 'Admin': [['Username', 'Password_Hash'], ['old_boss', 'x']]}.items():
                old.execute(f'CREATE TABLE "{table}" ({", ".join(header)})')
                old.executemany(f'INSERT INTO "{table}" VALUES ({",".join("?" * len(header))})', [[str(v) if isinstance(v, datetime) else v for v in row] for row in rows])
            old.commit()
            old.close()
            with mock.patch('builtins.print'):
                server.import_source(self.db, file)
            self.assertEqual(self.rows('SELECT User_ID, Registered_At FROM "User"'), [('D0001', '2026-01-01 08:00:00')])
            self.assertEqual(self.rows('SELECT * FROM Admin'), [('old_boss', 'x')])
            with self.assertRaises(SystemExit):
                server.import_source(self.db, file)

    # ---------- front end ----------
    def test_the_pages_show_the_same_rules_as_the_server(self):
        app, text = ((server.PUBLIC / 'js' / name).read_text() for name in ('app.js', 'db-content.js'))
        for name in ('MAX_DEBATERS', 'FEE', 'PACKS', 'COIN_VND'):
            self.assertEqual(ast.literal_eval(re.search(rf'\b{name} = (\[.*?\]|\d+)', app)[1]), getattr(server, name), name)
        block = re.search(r'const CHOICES = \{\n(.*?)\n\};', text, re.S)[1]
        shown = {key: ast.literal_eval(values) for key, values in re.findall(r'(\w+): (\[.*?\])', block)}
        self.assertEqual({**shown, 'feeMode': ['Free', 'Paid']}, server.CHOICES)  # app.js draws the two fee modes itself


if __name__ == '__main__':
    unittest.main()
