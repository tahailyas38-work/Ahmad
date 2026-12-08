# Ahmad Amir site: corporate redesign review

Run it with `npm run dev -- --port 5187`, then open http://localhost:5187.

## Direction
- I looked at KKR, General Atlantic, Blackstone and Sequoia. They share:
  - warm white or paper backgrounds with one dark ink;
  - large light serif headlines;
  - hairline rules instead of boxes;
  - a band of key figures;
  - portfolio tables;
  - restrained, purposeful motion.
- **Colour:** paper (#f5f4f0), white, ink (#0e1116) and one deep navy (#0f1e30) for the dark bands. There are no sector colours, no gold and no gradients. Photos are partly desaturated, and logos are greyscale until hovered.
- **Type:** Fraunces Light for headlines and Manrope for text. Small uppercase labels number the sections (01 — About, 02 — Journey, …).
- **Corners:** 6–8px.

## Sections
The live content and order are kept. Every section has a new layout and new interaction.

| Section | Structure | Interaction |
| --- | --- | --- |
| Hero | Name and an italic "Entrepreneur" line, intro text with a call to action, a wide city image with a white fact card, a six-column index of areas, and a greyscale company strip | Line-by-line headline intro, the image opens out, a "Working in …" ticker, count-ups and a slow logo marquee |
| About | A two-column editorial layout: the heading on the left, a large serif statement on the right, then a four-cell fact sheet | The statement darkens word by word as you scroll |
| Journey | A full-width fabric-hall image above a horizontal timeline: 2022, 2025, 2024–2026 | The image moves slowly as you scroll, the timeline line draws in and each chapter node fills; on mobile the timeline turns vertical |
| Work (navy) | The six areas as a list, with a detail panel beside it: icon, statement and "Through …" companies | Click an area to open it. On desktop the list also advances on its own with a progress line until the visitor picks one. On mobile it is a plain accordion |
| Ventures | A portfolio table with Company, Sector, Role and Since columns, plus underline filters with counts | Filter by sector; click a row to see the summary and a website link; logos gain their colour on hover |
| Quote | A navy band with the city photo faint behind it and a large italic serif quote | Slight movement on scroll; the words fade in |
| Recognition | The heading stays in place on the left; on the right, a navy route map above three numbered steps | The Hong Kong to London arc draws in, with pulsing city rings and a point travelling along the route |
| **Reach (new)** | "Where the Work Happens": Hong Kong, London, China, Japan and Pakistan, with what happens in each | Live local time in each place, with a ticking colon and the part of the day |
| Contact (navy) | A large "Let's Connect", the call to action, then a four-column footer (sections, ventures with links, areas) and a "Back to top" link | Underline and arrow hover states |

## Accessibility
- All motion stops under `prefers-reduced-motion`; Work then does not advance on its own.
- Expandable rows and panels use `aria-expanded` and the `hidden` attribute. Filters use `aria-pressed`, and the result count is announced to screen readers.
- There is a skip link, and focus rings are visible on light and dark backgrounds.

## No photos of Ahmad
The only photos are the city (hero and quote) and the fabric hall (journey). The AA monogram is used where a portrait would go.

## Checked
- `tsc` and `npm run build` pass.
- Desktop (1440×900) and mobile (375×812) were checked section by section. There is no horizontal overflow.
- The Work tabs, venture filters and row expansion all work.

## Still open
- **Email:** `contact.email` in `src/content/site.ts` is blank, so "Connect via Email" scrolls to the footer.
- **Copy:** two lines are mine and not on the live site: "From the factory floor outward" (journey caption) and the "Where the Work Happens" notes, which only restate facts already on the site. Edit or remove them in `src/content/site.ts` and `Journey.tsx`.
- **Not pushed:** pushing to `main` deploys to production.
