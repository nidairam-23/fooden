# Hotel Food Inn Website (Prototype)

React + Vite + Bootstrap 5 + React Icons. No backend needed yet.
All Hotel Food Inn business details are **placeholders** until the owner confirms them.

## 1. Run it
Install Node.js (LTS) from nodejs.org, then in this folder:

```bash
npm install      # downloads dependencies (first time only)
npm run dev      # starts the site at http://localhost:5173
npm run build    # makes the production version in /dist
npm run preview  # previews the production build
```

## 2. What each folder does
| Path | Purpose |
|---|---|
| `index.html` | The single HTML page. Fonts and page title live here. |
| `src/main.jsx` | Starts React and loads Bootstrap + our CSS. |
| `src/App.jsx` | Chooses which page to show. |
| `src/pages/Home.jsx` | The list of sections, top to bottom. Reorder them here. |
| `src/components/` | One file per section (Hero, Menu, Gallery...). |
| `src/data/` | **Everything you edit for the client**: details, menu, copy. |
| `src/utils/` | Small helpers: WhatsApp links, form validation, image loader. |
| `src/styles/global.css` | All design: colours, fonts, spacing, animations. |
| `src/assets/images/` | Put photos here. |
| `public/` | Files served as-is (favicon). |

## 3. How React components work (in 30 seconds)
A component is a function that returns HTML-like code (JSX). `Hero.jsx` draws the hero;
`Home.jsx` places `<Hero />` on the page. Data (like the menu) is kept in `src/data/` and the
component loops over it with `.map()`, so changing data changes the page, no HTML editing.
`useState` remembers values that change (the selected menu category, search text, form fields).

## 4. Common changes
**Business details** (phone, WhatsApp, address, hours, socials, map): `src/data/siteConfig.js`.
- `whatsappNumber`: digits with country code, e.g. `"919876543210"`. Every WhatsApp button uses it.
- `mapQuery`: type the restaurant name + address; the map updates.
- Empty values show "To be confirmed"; empty social links hide the icons.

**Menu items and prices**: `src/data/menuData.js`. Set `price: 250` (or `null` for "Ask us"). Remove `sample: true`.
**New menu category**: give any item `category: "Chaats"`. The filter chip appears automatically.
**Signature dishes**: set `signature: true` on a dish.
**Text** (about, highlights, reasons, reviews, gallery captions): `src/data/content.js`.
**Photos**: copy a file (e.g. `paneer.jpg`) into `src/assets/images/`, then write `image: "paneer.jpg"` in the data file.
  The hero photo is the `HERO_IMAGE` constant at the top of `Hero.jsx`. Current photos are illustrative stock images; replace them with photos the restaurant owns or has licensed. See `src/assets/images/IMAGE-CREDITS.md` for their sources.
**Colours and fonts**: the `:root` block at the top of `src/styles/global.css`. Fonts are loaded in `index.html`.
**New icon**: import it in `src/components/icons.js`, then use its name in `content.js`.

## 5. Adding a new page
1. `npm install react-router-dom`
2. Create `src/pages/Offers.jsx`.
3. In `App.jsx`, wrap in `<BrowserRouter>` and add `<Route path="/offers" element={<Offers />} />`.
4. On Vercel, add a `vercel.json` with a rewrite of all paths to `/index.html`.

## 6. Features that use external services
- **Reservation and contact forms** have no backend. After validation they open WhatsApp with the message
  pre-filled, and the visitor presses send. No data is stored. For real bookings later, add a Flask endpoint (or a
  service like Formspree) and `fetch()` the form data to it inside `submit()` in `Reservation.jsx` / `Contact.jsx`.
- **Google Maps** uses the free embed URL, no API key.
- **Fonts** load from Google Fonts (needs internet).

## 7. Deploy to Vercel
```bash
git init && git add . && git commit -m "Hotel Food Inn prototype"
# create an empty GitHub repo, then:
git remote add origin <your-repo-url> && git push -u origin main
```
On vercel.com: **Add New → Project → import the repo**. Vercel detects Vite; build command `npm run build`,
output `dist`. Click Deploy. Every `git push` redeploys.

## 8. Before showing the client
Replace placeholders, add real photos, and only publish reviews, prices and awards the owner has confirmed.
