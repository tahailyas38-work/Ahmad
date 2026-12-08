# Ahmad Amir site: UI uplift review

Run it with `npm run dev -- --port 5187`, then open http://localhost:5187.

## What stayed the same
- All copy and the journey come from the live site (ahmadamir.co), in `src/content/site.ts`.
- The page tells the same story in the same order: Entrepreneur hero, About Me, My Journey, My Work, Businesses & Ventures, quote, CUPP Milestone, Let's Connect.
- There are no photos of Ahmad's face. The only photos are the fabric hall (Journey) and the city at dusk (quote). An AA monogram stands in for the portrait.
- Page title, description and OG tags match the live site again.

## What is new
- **Hero:** a slowly drifting network of points (brass hubs, one per area of work) that leans toward the cursor. "ENTREPRENEUR" rises in letter by letter. A "Working in …" ticker cycles through the six areas. The 6+ and 9+ figures count up. A logo marquee shows the ventures.
- **About:** the paragraph lights up word by word as you scroll.
- **Journey:** the fabric-hall image stays in place and zooms slowly. A progress line fills as you scroll, the active chapter lights up with a 01/02/03 counter, and each chapter lists its ventures.
- **Work:** six colour-coded cards with a spotlight that follows the cursor, each linking to its companies.
- **Ventures (new layout):** a deep-teal section. Filter by Manufacturing, Technology, Consumer, Sourcing, Investment or Parent; each filter shows its count. Rows show the logo, role, year and a short summary.
- **Quote:** the city image moves with a light parallax and the quote blurs in word by word.
- **Milestone (new visual):** an animated map draws the route from Hong Kong to London for CUPP, with a point travelling along it.
- **Contact:** a slowly rotating light beam behind it, and the email button leans toward the cursor.
- **Header:** a scroll-progress bar, and the current section is highlighted.
- **Style:** colour comes from navy, teal and brass, with a separate colour for each sector. Corners are 6–12px.

## Accessibility
- All motion is turned off under `prefers-reduced-motion`.
- The hero canvas pauses when it is off screen.
- Filters use `aria-pressed`, and the result count is announced to screen readers.
- There is a skip link, and focus rings are visible.

## Checked
- `npm run build` passes.
- Desktop (1440×900) and mobile (375×812) were checked section by section, including the mobile menu and the venture filters. There is no horizontal overflow.

## Still open
- **Email:** `contact.email` in `src/content/site.ts` is blank, as it is on the live site. Until it is set, "Connect via Email" scrolls to the footer instead of opening a `mailto:` link.
- **Not pushed:** pushing to `main` deploys to production on Vercel.
