# Bonkieskoek

Website for Bonkieskoek (Eksi Kuku, Rotterdam). Built with Astro.

```bash
npm install
npm run dev     # http://localhost:4321
npm run build   # static output in dist/
```

Content lives in `src/data/site.ts`. Images live in `public/img` (cakes from bonkieskoek.nl, `insta/` from instagram.com/bonkieskoek).

## Content beheren (TinaCMS)

Alle teksten, prijzen, foto's, kleuren en openingstijden staan in `content/` en zijn te bewerken via **/admin**.

- **Lokaal:** `npm run dev`, dan http://localhost:4321/admin/index.html (lokale modus, geen login nodig; opslaan schrijft direct naar `content/`).
- **Online:** https://bonkieskoek-preview.netlify.app/admin (login via Tina Cloud). Elke opslag wordt een commit op GitHub; Netlify bouwt de site opnieuw, na ongeveer een minuut is de wijziging live.

Nodig op Netlify (Site configuration → Environment variables): `TINA_CLIENT_ID` en `TINA_TOKEN` (uit app.tina.io). Zonder deze variabelen wordt de site gebouwd zonder /admin.

| In de admin | Bestand |
|---|---|
| Instellingen & kleuren (mededeling, openingstijden, kerstblok, online bestellen, contact) | `content/settings/site.json` |
| Cakes (webshop) | `content/cakes/*.json` |
| Menu in de winkel | `content/pages/menu.json` |
| Homepagina | `content/pages/home.json` |
