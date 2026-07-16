# La Guarecita Restaurant

Website for **La Guarecita Restaurant** — authentic Mexican cuisine in Katy, TX.

🔗 **Live site:** https://la-guarecita-restaurant.vercel.app

## About

A fast, responsive, single-page marketing site built with plain HTML, CSS, and
vanilla JavaScript — no build step, no dependencies.

### Features

- 🌮 Brand styling drawn from the restaurant's logo (red, green, gold, cream)
- 🗣️ **Bilingual** — English / Spanish toggle (remembers the visitor's choice,
  auto-detects browser language)
- 📋 Tabbed menu with real, confirmed prices where available
- 🕒 Hours, location, embedded Google Map, and click-to-call
- 📱 Fully responsive with a mobile nav

## Structure

```
index.html        Page markup
css/styles.css    Brand stylesheet
js/main.js        Menu data, translations (i18n) + interactions
assets/logo.jpg   Restaurant logo
```

## Editing content

- **Menu items & prices:** edit the `MENU` object in `js/main.js`.
- **Translations / site copy:** edit the `T` dictionary in `js/main.js`.
- Contact details (address, phone, hours) live directly in `index.html`.

## Local preview

Just open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deployment

Hosted on [Vercel](https://vercel.com) as a static site. To deploy:

```bash
vercel deploy --prod
```

---

📍 5304 E 5th St, Katy, TX 77493 · 📞 (281) 391-8226
