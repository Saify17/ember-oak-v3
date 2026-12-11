# Ember & Oak — Texas BBQ Restaurant in Austin (US conversion of Spice Garden)

## STAGING V3 — TOP #2 variant (2026-12-11)
Staging copy of v2 in `staging/ember-oak-v3/`, deployed to GitHub Pages
**https://saify17.github.io/ember-oak-v3/** (repo `ember-oak-v3`). Every section
uses the TOP #2 pick from `recommended_picks.md` /
`overnight_samples_inventory.md` §4 (v2 used TOP #1), so v3 is a visibly
different option for Saify to compare:
- Hero **H1** coal classic (was H3 fire photo + scrim) — plain coal bg, warm
  ember glow, plate right, trust bar (delivery / payment / 30–45 min / address)
- Story **S1** coal, feathered pitmaster portrait (was S2 cream wide photo +
  quote overlay) — pitmaster photo left with `.about-feather` mask, checklist
  + stat row in dark cards
- Menu **M4** deep green glass (was M1 cream cards) — pine-900 bg, glass cards,
  gold prices
- Feasts **F1** cream cards (was F2 coal feature + smalls) — 3 equal white
  photo cards, full-width Add feast buttons
- Reviews **R4** ivory rows + big 4.8 stat (was R2 cream editorial grid) —
  left stat column with Order button, 5 verified rows
- Reservations **V1** coal form (was V3 deep green photo + form) — copy +
  bullets left, white form card right, no photo
- Footer **F3** over fire photo (was F4 gold CTA band) — gal-fire.jpg + dark
  scrim, Order button kept inside the footer
- Hero-load fix: plate PNG moved to `public/hero-plate.png` (stable URL) with
  `<link rel="preload" as="image">` in `index.html` + `fetchPriority="high"`
  on the hero img, so the photo is in flight at first paint instead of black.
  The old hashed `src/assets/hero-plate.png` import was dropped (saves a
  duplicate 768 KB in the bundle); the file stays in `src/assets/` unused.
- New i18n keys `reservePoint1–3` (EN + ES) for the V1 bullets.
- Everything else is v2: cart, WhatsApp ordering (+92 304 7437115), EN/ES
  toggle, 12px margins, custom orange "E" favicon, reservations to
  localStorage.
- Verified 2026-12-11 (Playwright + local dist): 0 console errors, 0 failed
  requests, all 31 images load, no horizontal overflow at 1440px and 390px,
  ES toggle / cart math ($18.95 + $2.99 = $21.94) / reservation confirmation
  (EO-xxxx) all pass. Screenshots: `staging/ember-oak-v3/verify-v3/`.
- Deploy: `npm run build -- --base=/ember-oak-v3/` → `dist/` (+ `404.html`,
  `.nojekyll`) → gh-pages branch of repo `ember-oak-v3`. New-repo lesson: seed
  `main` with a README first, then push dist to `gh-pages`.

Fictional **American smokehouse in Austin, TX** built as a **Fiverr portfolio
sample**: React 19 + Vite 8 + Tailwind CSS v4. No backend — orders go to
WhatsApp, reservations save to localStorage. Converted from the Spice Garden
(Pakistani restaurant, Multan) codebase — the original folder is untouched.

## Brand

**Ember & Oak** — oak-fired Texas smokehouse, 1200 S Congress Ave, Austin,
TX 78704. Phone placeholder (512) 555-0148, WhatsApp placeholder +1 (512)
555-0148. USD prices, American English, EN/ES toggle (no RTL).

## Sections (complete — nothing missing)

Hero (arch-masked photo, floating cards, parallax) → marquee strip → About /
Our Story (animated counters) → Menu (20 dishes, 6 categories) → Family
Feasts (3) → Gallery (6, lightbox) → Reviews (auto-rotating slider) →
Reservations (date/time/party form, confirmation + reference) → FAQ
(accordion) → Visit Us (hours + live open-now, location, delivery) →
Contact (info cards + WhatsApp message form) → Footer.

## Features

- **Menu as real text**: 20 dishes — BBQ, Burgers, Steaks & Mains, Sides,
  Drinks, Desserts — USD prices, spice levels, Pitmaster's Pick / Bestseller
  badges. **Search + sticky category tabs + Bestsellers filter**
- **Cart** (add / quantity stepper / remove, saved in localStorage) with
  subtotal, delivery fee ($2.99, free over $35) and total
- **WhatsApp checkout**: builds the full order message (items, totals, name,
  phone, address, delivery/pickup) and opens `wa.me` — no commission
- **3 Family Feasts** with struck-through "was" prices and "Save $X" badges
- **Reservations**: date/time/party size/name/phone → confirmation with
  reference (e.g. EO-H6NP), saved to localStorage, optional WhatsApp confirm
- **EN / Español toggle** — the whole UI translates
- **Open-now indicator** (live, from real hours: Sun–Thu 11 AM–10 PM,
  Fri–Sat 11 AM–11 PM) in header, hero and Visit Us
- **Sticky glass navbar + mobile menu**, floating WhatsApp button, sticky
  mobile bottom bar (View Cart + Order on WhatsApp), tap-to-call
- **Modern package**: scroll-reveal (IntersectionObserver), hover lift +
  shadow, image hover zoom, button scale, floating badges, marquee strip,
  smooth counters, subtle 3D (perspective tilt on hero/about/reservation
  cards, parallax glow layers, layered shadows)
- Payment: Card · Apple Pay · Cash. Tip note in the cart. Delivery areas:
  Downtown, South Congress, Zilker, Mueller, Hyde Park, Round Rock, Cedar
  Park, Pflugerville. Minimum order $12, delivery 30–45 min.

## Photos

31 distinct real food photos, free to use (CC licences), fetched via
Openverse from Flickr / Wikimedia Commons and verified one by one before
use. **Zero repeats anywhere** — every dish, deal, gallery and hero photo
is unique. Photos showing people, the wrong dish, a brand logo or a
watermark were rejected and replaced (e.g. coleslaw, cornbread, sheet cake
and the hero were re-sourced 2–3 times). Two dish names changed to match
verified photos: "Banana Pudding" → "Warm Bread Pudding", "Coleslaw" photo
is the verified slaw bowl. Originals in `photo-sources/raw/`; optimised
copies in `src/assets/` (max 1200 px, ~3.75 MB total). Sourcing scripts and
contact sheets in `photo-sources/`.

## Run / deploy

```bash
npm install
npm run build        # → dist/
npm run preview      # serve locally to check
```

Deploy `restaurant-us-dist.zip` (3,846,131 B) with Netlify Drop
(drag-and-drop) or any static host — as a NEW site (do not overwrite Spice
Garden).

## Swap the WhatsApp number (one line)

`src/lib/config.js` → `WHATSAPP_NUMBER` (digits only, with country code).
It is currently a **PLACEHOLDER** (`15125550148`, not a real number), and the
display phone `(512) 555-0148` and email `hello@emberandoak.com` are
placeholders too. Swap them before presenting the site as a real client's
work.

## Verification (2026-12-04, Playwright + Chromium)

Build clean, 0 console errors, 0 failed requests, all 31 images load.
Desktop + mobile checked with screenshots viewed: menu search ("brisket"
→ 2), Burgers filter (→ 3), cart math ($18.95 + $2.99 = $21.94),
WhatsApp URL (wa.me/15125550148 with full order), EN→ES toggle (full UI
translates), gallery lightbox (keyboard nav), FAQ accordion, reservation
flow (confirmation EO-H6NP), mobile 390 px (0 horizontal overflow).
Two fixes applied after review: glass header opacity raised (content bled
through) and mobile cart button shortened to an icon.

## v2 — 2026-12-05 (Saify's review fixes)
- **Hero plate blends seamlessly:** the arch-masked photo is gone. The plate is now a
  transparent-background PNG (`src/assets/hero-plate.png`, cut out from the v1 hero
  photo with rembg u2netp + edge cleanup), sitting directly on the dark hero with a
  soft drop shadow — no shape outline at all. Floating cards kept (rating, Pitmaster's
  Pick, call chip).
- **Our Story image replaced:** the smoker photo is gone. New portrait 3:4 photo of
  sliced smoked brisket with bark (`src/assets/about-brisket.jpg`, Openverse CC-BY,
  "Mmm... smoked brisket", Flickr 7927684@N03) in an arch-top frame — no rectangle.
- **WhatsApp → +92 304 7437115** (`WHATSAPP_NUMBER = '923047437115'` in
  `src/lib/config.js`): float button, hero order, cart checkout, reservation confirm
  and contact form all go to wa.me/923047437115. Displayed US call number
  (512) 555-0148 unchanged.
- Old assets `hero.jpg` / `about-smoker.jpg` removed. Deploy zip:
  `restaurant-us-v2-dist.zip` (redeploy to the SAME Netlify site,
  elaborate-griffin-093e0a.netlify.app). Verified in Playwright: 0 console errors,
  0 failed requests, desktop + mobile, all WhatsApp flows to the new number.

## v3 — 2026-12-05 (Our Story image only — preview for Saify)
- Saify approved the hero ("hero image theek ha best ha") and everything else;
  v2 is FINAL unless this preview wins him over — v2 zip is preserved for an
  easy revert. ONLY the Our Story image changed here.
- **v3 preview (REJECTED by Saify):** the feathered style was approved ("image
  style acha ha") but the Pecan Lodge platter photo was rejected. Platter file
  `about-platter.jpg` deleted; preview zip `restaurant-us-v3-dist.zip` kept
  for the record only.
- **v3 FINAL (Saify: "its final"):** Candidate A — pitmaster at work, tending a
  smoker full of sausages and ribs, thick smoke, warm amber glow
  (`src/assets/about-pitmaster.jpg`, 1400×930, Wikimedia CC BY, "Turning the
  Meat in a barbecue smoker chicago.jpg", Southern Foodways Alliance). Picked
  from 3 candidates Saify reviewed; same feathered treatment as the v3 preview.
- **NO shape at all:** arch frame, ring and shadow removed, plus the gradient
  blob behind the photo. New `.about-feather` class in `src/index.css`:
  radial-gradient mask (solid 55% → transparent 97%) so the photo's edges fade
  softly into the cream section background — photo and background read as one
  piece. "4 AM — The fire starts every day" badge kept. Hero untouched.
- Old assets `about-brisket.jpg` and `about-platter.jpg` removed. Deploy zip:
  `restaurant-us-v3-final-dist.zip` (redeploy to the SAME Netlify site).
  Verified in Playwright: 0 console errors, 0 failed requests, desktop +
  mobile (0 overflow), mask confirmed in computed styles (border-radius 0,
  no shadow/ring).
