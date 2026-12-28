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

Run the site, then open http://localhost:8000:

```bash
python3 server.py
```

Run the tests:

```bash
python3 -m unittest
```

- `server.py` – web server, import, sign-up and sign-in
- `schema.sql` – the 7 tables of the ERD with their rules, plus `Admin`
- `test_server.py` – tests, run on a temporary database
- `index.html` – page shell
- `css/style.css` – all styles
- `js/app.js` – hash router, pages and interactions
- `js/content.js` – Vietnamese and English text, tournament list
- `js/db-content.js` – text for accounts, the Data page and the Admin page, and the data dictionary
- `js/mock.js` – invented upcoming spars and judge slots, labelled as samples

Routes: `#/`, `#/spars`, `#/spar/s1`, `#/spar-booking`, `#/tournaments`, `#/sparnow`, `#/login`, `#/register`, `#/forgot-password`, `#/check-your-email`, `#/terms`, `#/privacy`, `#/data`, `#/admin`.

Sign-up asks whether you are a debater or a judge, and saves to `User` plus `Debater` or `Judge`. The Data page describes every table and shows totals only. The Admin page lets admins view all tables, without password hashes.

The database is the local file `debatiom.db`. It holds names, emails and password hashes, so git ignores it: do not commit it. New sign-ups are saved there, not in the Google Sheet. To import again, move or delete that file first, which also removes the new sign-ups and admins.

Not included: Google sign-in, emails, hosting or joining spars, payments, visit tracking, and sign-in for the accounts imported from the sheet. The server only accepts connections from this computer and is not ready to be put online.

The logo, mascot, avatar, coin and tournament posters are placeholders: overwrite the SVG files in `assets/` with your own. Contact details are placeholders too. The interface design, most interface text and the tournament information come from the original site and belong to their owners. This project is not affiliated with Debatium. Get permission, or replace that content, before deploying it.
