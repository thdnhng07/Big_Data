# Big_Data

## Debatiom

A study re-creation of the public pages of [debatium.org](https://debatium.org/) in plain HTML, CSS and JavaScript. No framework, no build step.

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

- `index.html` – page shell
- `css/style.css` – all styles
- `js/app.js` – hash router, pages and interactions
- `js/content.js` – Vietnamese and English text, tournament list
- `js/mock.js` – invented sample data standing in for the API

Routes: `#/`, `#/spars`, `#/spar/s1`, `#/spar-booking`, `#/tournaments`, `#/sparnow`, `#/login`, `#/register`, `#/forgot-password`, `#/check-your-email`, `#/terms`, `#/privacy`.

There is no backend. The login and register forms only validate input; nothing is sent or stored. Pages behind login are not included.

The logo, mascot, avatar, coin and tournament posters are placeholders: overwrite the SVG files in `assets/` with your own. Contact details are placeholders too. The interface design, most interface text and the tournament information come from the original site and belong to their owners. This project is not affiliated with Debatium. Get permission, or replace that content, before deploying it.
