# Hawkance — Event Management Website

A fresh build in the San Rita style reference, adapted for Hawkance event
management. This folder is separate from the older `event-management-website`
folder — that working site was not touched.

## Open it

- Double-click `index.html`, or
- Open this folder in Antigravity and preview `index.html`.

Files:
- `index.html` — page structure + JavaScript (inline, so it also works where
  separate `.js` files are blocked)
- `styles.css` — the full San Rita token system and layout
- `DESIGN.md` — the style reference summary this build follows
- `assets/` — temporary placeholder photos (see `assets/CREDITS.md`)

## What was copied from the reference

- Colours: highlighter mint `#e2ffcc`, sage `#84907f`, carbon ink `#161b13`,
  forest charcoal `#2d3329`, topo gray `#dde2e4`
- Massive condensed display headlines (Bebas Neue standing in for F37stout),
  line-height 0.90, mint on dark / overlapping photography
- Mono uppercase UI text at 10/12/16px, -0.01em tracking
- 1px outlined ghost buttons ("SHOW TRAILS"), 0px radius, no shadows
- Alternating full-bleed light/dark bands, 67px section rhythm
- Tilted scrapbook photo cluster (-8°/+12°/+4°/-4°) on carbon ink
- Circular icon badge, scroll cue, footer caption block
- Click-to-move flow: Show trails menu, chapter index, hotspots, service rows
  and process markers all move you through the site, with a polygon wipe

## What was adapted for Hawkance

- Trails became event chapters: Start, Services, Process, Who we are, CEOs,
  Enquire
- Route markers became the planning process: Idea → Venue → Design → Vendors
  → Show day
- Added an enquiry form (name, phone, event type, date, city, guests, budget)

## Placeholders to replace later

- All photos in `assets/` are temporary stock / generated placeholders —
  swap in real event photos and videos when you have them
- CEO names ("CEO 01 — Name to add") and portraits
- Business WhatsApp number: add it in `index.html` to turn the enquiry form
  into a one-tap WhatsApp send (currently it prepares a copy-ready message)
- No San Rita pictures, branding or copy were used
