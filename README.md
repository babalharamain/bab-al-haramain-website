# باب الحرمين — Umrah Transport website

Static website (HTML/CSS/JS, no build step), separate pages with a tab bar on every page.
Open `index.html` or upload the whole folder to GitHub / any static host.

## Pages
- `index.html` — Home: hero, services, popular routes preview, why us, contact strip
- `book.html` — Booking: 3 steps (vehicle → route → details → WhatsApp). Preselect with `book.html?vehicle=staria&route=mak-mad`
- `fleet.html` — Fleet: all 6 vehicles, Book button per vehicle
- `routes.html` — Routes & Rates: full table, 10 routes × 6 vehicles (tap a price to book)
- `ziyarat.html` — Ziyarat tours with internal tabs: Makkah, Madinah, Taif, Badr
- `faq.html` — FAQ + contact
- `privacy.html`, `terms.html`, `cancellation.html` — policies
- Shared: `style.css`, `app.js` (rates/vehicles data + booking logic), `assets/`

## Key data (in app.js)
1. WhatsApp booking number (`CONFIG.whatsappNumber`): +92 337 9248184 (Aji's number, 2026-12-30).
2. Rates in the `ROUTES` table are Aji's confirmed new rate list (2026-12-30), per vehicle in SAR.
3. Vehicle passenger capacities (`VEHICLES`) are Aji's confirmed capacities; bag capacity equals passenger capacity for every vehicle (Aji's instruction, 2026-12-30). Vehicles: 3 black (Camry, H-1, Yukon), 3 white (Staria, HiAce, Coaster).
4. Final logo (approved by Aji 2026-12-30): open golden doors with the Kaaba in gold line art. Full logo `assets/logo.png`, header emblem `assets/logo-small.png`, `favicon.png` / `favicon.ico`, `assets/apple-touch-icon.png`. Shown in header and footer on every page.
