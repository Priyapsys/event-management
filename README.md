# Event Studio — event management website

A one-page event management website built as a San Rita-style terrain
experience: a persistent topographic canvas behind the whole page, and
scrolling moves a camera that zooms in/out, pans and dives through sections
instead of a plain linear page.

Motion included:

- Pinned hero dive — contour terrain zooms/rotates, headline lines fly apart
  and scale, photo cards sweep in and grow, hotspots pulse
- Zoom gate — a framed festival image expands to full screen while the
  display word scales up
- Services — images zoom inside their frames, cards drift at different depths
- Process — pinned horizontal trail; scrolling moves the route sideways and
  a marker travels along the dashed trail
- Field notes — scattered tilted photo cards at different parallax depths
  over a giant outlined word
- About — words light up one by one as you scroll
- Grain overlay, map HUD (section / coordinates / elevation), velocity-reactive
  marquee, lerped smooth scroll camera
- `prefers-reduced-motion` disables the pinned/zoom effects

Palette/type from the chosen reference: highlighter mint `#e2ffcc`, carbon
ink `#161b13`, sage `#84907f`, forest `#2d3329`, topo gray `#dde2e4`,
Bebas Neue display, JetBrains Mono UI, sharp corners, flat outlined buttons.

No San Rita pictures, text or branding are used. Images in `assets/` are
temporary Pexels stock placeholders (see `assets/CREDITS.md`) — they are not
the owner's events. Replace them with real photos/videos before launch.

## Open it

Open `index.html` in any browser. No build step and no server needed.
Scroll normally — hero, zoom gate and process are short pinned scroll
sequences that track your scroll directly and work with touch. The zoom gate also spreads as a circle on scroll. Click the
Weddings/Fests/Birthdays hotspots to dive into a section, and click any
photo card to zoom it. The Who we are section has five generated CEO placeholder
pictures (`assets/ceo-1.jpg` to `assets/ceo-5.jpg`) — replace names, roles
and pictures with real details.

## Files

- `index.html` — all sections + inline scroll-motion engine and form handling
  (inline because the owner's PC blocks writing a separate `.js` file)
- `styles.css` — design system, pinned stages, responsive + reduced motion
- `assets/` — temporary images now; your own event photos/videos later

## Before launch — replace these placeholders

1. **Brand name:** "Event Studio" is a placeholder. Search and replace it in
   `index.html` (title, header, footer) once the real name is final.
2. **Enquiry form:** it validates and prepares a copyable enquiry summary.
   Connect it to your real email, WhatsApp number or a form service.
3. **Photos:** replace the temporary images in `assets/` with your own,
   keeping the same filenames to avoid editing HTML, and remove the
   "Temporary image" captions.
4. **Contact details:** add real phone, email, city and social links.
5. **Services/prices:** starter content — edit to match what you offer.

## Note on location

This is a completely separate project folder. It does not belong inside
`my_project` (GlobalPay). Open this `event-management-website` folder in
Antigravity as its own project when you want to edit it.
# event-management
