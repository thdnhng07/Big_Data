# Big_Data

## Debatiom

A study re-creation of the public pages of [debatium.org](https://debatium.org/) in plain HTML, CSS and JavaScript, with a small Python server and a MySQL database. No framework, no build step.

You need MySQL 8.4 or newer, and the Python packages:

```bash
python3 -m pip install -r requirements.txt
```

Create an empty database in MySQL (`CREATE DATABASE debatiom`), then tell the server where it is. Never save this address in a file that git tracks, because it holds the password. In zsh this asks for it without showing it:

```bash
read -rs "DATABASE_URL?mysql://user:password@host:port/database: " && export DATABASE_URL
```

If the password has characters like `@`, `/`, `:` or `#`, write them percent-encoded (`@` is `%40`).

Make the empty tables:

```bash
python3 server.py --create-tables
```

Or make and fill them, from the project's Google Sheet (link sharing must be on), an `.xlsx` copy of it, or the `debatiom.db` file of older versions. The first two need `python3 -m pip install openpyxl`:

```bash
python3 server.py --import "<Google Sheet link, .xlsx file or debatiom.db>"
```

Create an admin account (it asks for a username and password):

```bash
python3 server.py --create-admin
```

Run the site, then open http://localhost:8000:

```bash
python3 server.py
```

Run the tests. They start a temporary MySQL server of their own and never touch your database:

```bash
python3 -m unittest
```

- `server.py` – web server, import, sign-up and sign-in, spar rooms and coins
- `api/index.py`, `vercel.json`, `requirements.txt` – run `server.py` on Vercel
- `schema.sql` – the 7 tables of the ERD with their rules, plus `Admin` and `Session`
- `test_server.py` – tests, run on a temporary MySQL server
- `public/index.html` – page shell
- `public/css/style.css` – all styles
- `public/js/app.js` – hash router, pages and interactions
- `public/js/content.js` – Vietnamese and English text, tournament list
- `public/js/db-content.js` – text for accounts, spars, coins, the Data page and the Admin page, and the data dictionary
- `public/js/mock.js` – invented judge slots, labelled as samples

## Run it on Vercel

Vercel publishes `public/` and runs `server.py` through `api/index.py` for every `/api/` request. The database is MySQL on [Railway](https://railway.com).

1. In Railway, open the MySQL service, then **Settings → Networking**, and add public access (TCP Proxy, port 3306). Vercel is outside Railway, so `mysql.railway.internal` does not work there. Copy the variable `MYSQL_PUBLIC_URL`.
2. On your computer, set `DATABASE_URL` to that address as shown above, then run `--create-tables` and `--create-admin`.
3. In the Vercel project, add `MYSQL_PUBLIC_URL`'s value as the environment variable `DATABASE_URL`, then deploy again.
4. Set `regions` in `vercel.json` to the place nearest the database, because every page makes several queries. For Railway's regions: Singapore `sin1`, California `sfo1`, Virginia `iad1`, Amsterdam `fra1`.

Times are always Vietnam time. Sign-ins last 7 days.

## How it works

Routes: `#/`, `#/dashboard`, `#/spars`, `#/spar/S0001`, `#/top-up`, `#/spar-booking`, `#/tournaments`, `#/sparnow`, `#/login`, `#/register`, `#/forgot-password`, `#/terms`, `#/privacy`, `#/data`, `#/admin`.

Until you sign in, `#/` is the landing page; afterwards it is the dashboard, which guests can open at `#/dashboard`. **Spar ngay** starts the onboarding at `#/sparnow`: a greeting, four questions (format, goal, how you join, day), a 6-second loading screen, then the number of matching rooms and a button to sign in. "Bỏ qua" (skip) appears 5 seconds after the first question and opens `#/spars`. The count is real: upcoming rooms on that day with 1 free seat, or 3 for a team. Choosing BP or "only need a judge" finds none, because every room is WSDC and those teams need their own room. The answers are not saved, and the goal does not change the count.

Sign-up asks whether you are a debater or a judge, and saves to `User` plus `Debater` or `Judge`. The Data page describes every table and shows totals only. The Admin page lets admins view all tables, without password hashes.

Spar rooms follow the product description (tab 26/12). Anyone signed in as a debater or judge can create a spar at least 2 hours ahead, or join one until 15 minutes before it starts. A spar is confirmed once it has 1 judge and 4 debaters (6 at most); Paid spars then take 59 coins from each debater. Until then members can leave, and the host can remove people or cancel. A spar still open at its start time is cancelled the next time the site is used. Everything is saved to `Spar_Details`, `Spar_Booking`, `Transaction` and `Debater`.

Debaters top up in packs of 50, 100, 200 or 500 coins, at 1 coin = 1,000 VND. **The payment is simulated**: no money moves, and these rows have a `Payment_Reference` starting with `DEMO`. Before going online, replace `top_up` in `server.py` with real PayOS orders.

An empty `Spar_Status` means the spar is open.

The database holds names, emails and password hashes, and so does an old `debatiom.db` file, which git ignores: do not commit it. New sign-ups are saved in the database, not in the Google Sheet. The import only fills a database without users.

Not included: Google sign-in, emails and other notifications, real payments, booking judge slots and visit tracking. On your computer, the server only accepts connections from that computer.

The logo, mascots (`mascot.svg` and the onboarding's `fox.svg`), avatar, coin and tournament posters are placeholders: overwrite the SVG files in `public/assets/` with your own. Contact details are placeholders too. The interface design, most interface text and the tournament information come from the original site and belong to their owners. This project is not affiliated with Debatium. Get permission, or replace that content, before deploying it.
