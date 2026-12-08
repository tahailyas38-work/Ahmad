# Ahmad Amir site: third pass review

Run it with `npm run dev -- --port 5187`, then open http://localhost:5187.
To see the splash again, clear `aa-splash-seen` in session storage or open a new tab.

## Direction
- I looked at investor sites such as Temasek and Mubadala. Both open on a full-screen city photo with only a few words and one action. Their colours are calm and their photos are large.
- The palette stays the same: paper, white, ink and one deep navy. Colour comes only from photos and company logos.

## Section by section

| Section | Before | Now |
| --- | --- | --- |
| **Splash (new)** | — | A navy screen. The AA mark draws itself, "Ahmad Amir" rises and a counter runs to 100. Then the screen lifts away into the hero. It lasts about 2 seconds and shows once per session. Click or any key skips it. It never shows under reduced motion. |
| **Hero** | Heading, text, two CTAs, an image with a card, an index and a logo strip | One full-screen photo of Hong Kong at dusk with "Entrepreneur · Hong Kong", the name, one line and one CTA. A thin bar holds "Scroll", the "Working in …" ticker and the Hong Kong coordinates. The header sits over the photo in white and turns solid after the hero. |
| About | — | Unchanged, as asked. |
| **Journey** | One unrelated image above a timeline | A sticky photo on the left changes with each chapter: factory floor (2022), Hong Kong street (2025), port containers (2024–2026). It shows the year, a 01/03 counter and a progress line. On mobile each chapter has its own photo. |
| **Work** | List with a panel on the right | Six large rows. On hover, a photo for that area follows the cursor and the other rows dim. On touch screens each row shows its photo. |
| **Companies** | Table with expanding rows | A navy grid of company cards with the **current logos**. Each card shows sector, year, name, role and a short summary, and links straight to the website where there is one. Cards have a pointer-following glow and sector filters with counts. A summary shows 9 companies, 6 sectors and the year 2022. |
| **Quote** | A plain band | A full-screen section that stays in place while you scroll. The words light up one by one over a photo of towers seen from below. |
| **CUPP** | Drawn map | Tower Bridge photo with the Hong Kong → London route drawn over it, pulsing city markers and a moving point, then the three steps. |
| Where the work happens | — | Kept, with live local clocks. |
| **Contact** | A big heading | A slow "Let's Connect →" marquee that links to the contact. It pauses on hover. A short line and CTA, then the same footer. |

## Logos
- These now come from the brand skill folders:
  - AJ Sourcing: the new gold wordmark.
  - Pause It: the new wordmark.
  - Protect It: SVG.
  - Phantom Imports: new; it had no logo before.
- The old `protect-it.png` was removed.

## Photos (Unsplash, free licence)
No photos of Ahmad are used. All files are in `public/images/`:
- **Hero:** `hero-hong-kong.jpg`, Unsplash photo-1602815403836-3dfe6062212c.
- **Journey:**
  - `journey-factory.jpg`: photo-1741176505800-caaa3a52631a.
  - `journey-hong-kong-street.jpg`: photo-1558980972-00fda2a8772e.
  - `journey-port.jpg`: photo-1494412651409-8963ce7935a7.
- **Work:**
  - `work-sourcing.jpg`: photo-1494412685616-a5d310fbb07d.
  - `work-manufacturing.jpg`: photo-1673201229733-69d19c5c4a87.
  - `work-technology.jpg`: photo-1631375937044-6dd5beac01d2.
  - `work-consumer.jpg`: photo-1757800946096-b3f14edd6809.
  - `work-real-estate.jpg`: photo-1443527394413-4b820fd08dde.
  - `work-markets.jpg`: photo-1651341050677-24dba59ce0fd.
- **Quote:** `quote-towers.jpg`, photo-1449157291145-7efd050a4d0e.
- **CUPP:** `london-tower-bridge.jpg`, photo-1520967824495-b529aeba26df.

## Accessibility
- **Splash:** hidden from screen readers, skippable, and off under reduced motion.
- **Hero ticker:** has a screen-reader list of all six areas.
- **Reduced motion:** the quote stops being sticky, the marquee stops and the cursor photo stays still.
- **Company cards:** real links that open in a new tab, with a screen-reader note.

## Checked
- `tsc` and `npm run build` pass.
- Desktop (1440×900) and mobile (375×812) were checked section by section, with no horizontal overflow.
- **Not proven:** the hover photo in Work. The preview pane was hidden and throttles animation, so I could not see it move. Please hover over the Work rows in a real browser.

## Still open
- **Email:** `contact.email` is blank, so the CTAs scroll to the footer.
- **Taha Madni site:** it still uses the old AJ Sourcing and Pause It logos. That is the `creatives_pool` site, which is not part of this change.
- **Not pushed:** pushing to `main` deploys to production.
