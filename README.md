# Big_Data

## Debatiom

A study re-creation of the public pages of [debatium.org](https://debatium.org/) in plain HTML, CSS and JavaScript, with a small Python server and a SQLite database. No framework, no build step.

Fill the database once, from the project's Google Sheet (link sharing must be on) or an `.xlsx` copy of it. This step needs `openpyxl` (`python3 -m pip install openpyxl`):

```bash
python3 server.py --import "<Google Sheet link or .xlsx file>"
```

Create an admin account (it asks for a username and password):

```bash
python3 server.py --create-admin
```

Run the site, then open http://localhost:8000. Accounts imported from the sheet can sign in only if `bcrypt` is installed (`python3 -m pip install bcrypt`):

```bash
python3 server.py
```

Run the tests:

```bash
python3 -m unittest
```

- `server.py` – web server, import, sign-up and sign-in, spar rooms and coins
- `api/index.py`, `vercel.json`, `requirements.txt` – run `server.py` on Vercel
- `schema.sql` – the 7 tables of the ERD with their rules, plus `Admin` and `Session`
- `test_server.py` – tests, run on a temporary database
- `public/index.html` – page shell
- `public/css/style.css` – all styles
- `public/js/app.js` – hash router, pages and interactions
- `public/js/content.js` – Vietnamese and English text, tournament list
- `public/js/db-content.js` – text for accounts, spars, coins, the Data page and the Admin page, and the data dictionary
- `public/js/mock.js` – invented judge slots, labelled as samples

## Run it on Vercel

Vercel publishes `public/` and runs `server.py` through `api/index.py` for every `/api/` request. It cannot keep a database file, so the data is in [Turso](https://turso.tech), which works like SQLite.

1. Create an empty database, so no personal data leaves your computer. Turso needs WAL mode:

   ```bash
   sqlite3 debatiom-online.db < schema.sql
   ```

   ```bash
   sqlite3 debatiom-online.db "PRAGMA journal_mode = WAL"
   ```

2. Add an admin account to it:

   ```bash
   python3 -c "import server; server.DB = server.ROOT / 'debatiom-online.db'; server.main()" --create-admin
   ```

3. Import `debatiom-online.db` into a Turso database in Tokyo. `vercel.json` runs the server in Tokyo (`hnd1`) too, because every page makes several queries. If the database is elsewhere, change `regions` to match.
4. In the Vercel project, set the environment variables `TURSO_DATABASE_URL` and `TURSO_AUTH_TOKEN`, then deploy again.

The online database and `debatiom.db` are separate: changes in one do not reach the other. Times are always Vietnam time. Sign-ins last 7 days.

## How it works

Routes: `#/`, `#/spars`, `#/spar/S0001`, `#/top-up`, `#/spar-booking`, `#/tournaments`, `#/sparnow`, `#/login`, `#/register`, `#/forgot-password`, `#/terms`, `#/privacy`, `#/data`, `#/admin`.

Sign-up asks whether you are a debater or a judge, and saves to `User` plus `Debater` or `Judge`. The Data page describes every table and shows totals only. The Admin page lets admins view all tables, without password hashes.

Spar rooms follow the product description (tab 26/12). Anyone signed in as a debater or judge can create a spar at least 2 hours ahead, or join one until 15 minutes before it starts. A spar is confirmed once it has 1 judge and 4 debaters (6 at most); Paid spars then take 59 coins from each debater. Until then members can leave, and the host can remove people or cancel. A spar still open at its start time is cancelled the next time the site is used. Everything is saved to `Spar_Details`, `Spar_Booking`, `Transaction` and `Debater`.

Debaters top up in packs of 50, 100, 200 or 500 coins, at 1 coin = 1,000 VND. **The payment is simulated**: no money moves, and these rows have a `Payment_Reference` starting with `DEMO`. Before going online, replace `top_up` in `server.py` with real PayOS orders.

An empty `Spar_Status` means the spar is open. Databases made before spar rooms are updated the first time `python3 server.py` runs; the old version is kept as `debatiom.db.backup`.

The database is the local file `debatiom.db`. It holds names, emails and password hashes, so git ignores it: do not commit it. New sign-ups are saved there, not in the Google Sheet. To import again, move or delete that file first, which also removes the new sign-ups and admins.

Not included: Google sign-in, emails and other notifications, real payments, booking judge slots and visit tracking. On your computer, the server only accepts connections from that computer.

The logo, mascot, avatar, coin and tournament posters are placeholders: overwrite the SVG files in `public/assets/` with your own. Contact details are placeholders too. The interface design, most interface text and the tournament information come from the original site and belong to their owners. This project is not affiliated with Debatium. Get permission, or replace that content, before deploying it.
