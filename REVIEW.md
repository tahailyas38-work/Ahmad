# Ahmad Amir site: redesign for review (8 Dec 2026)

Committed locally on `main`. **Not pushed.** Pushing to `main` deploys to production on Vercel, so wait for your yes.

## Run it

```bash
npm run dev -- --port 5187
```

Then open http://localhost:5187

## What changed

- **No photos of Ahmad.** All photographs were removed from the page and from `public/images`, including the quote portrait. The visuals are now a new **AA monogram** (two rising A strokes with a brass trend line), the white venture logos, charts and type.
- **New look.** Deep navy hero and footer, a deep teal Thesis band and light paper sections, with brass and teal accents and six sector colours. Fraunces serif headings with Manrope body text. Corners are 6, 8 or 12px.
- **The copy speaks to founders and co-investors.** Positioning: *"Capital that knows the factory floor."* Sections, in order:
  1. **Hero.** Headline, two CTAs and a live panel: a chart of companies built or backed (2 → 9, 2022–26) and a focus-by-sector bar. A count-up strip shows 9 companies, 6 sectors, 4 markets and 50+ suppliers.
  2. **For founders.** What he brings: a supply chain, operator hours, a route to market and patient capital.
  3. **Thesis.** Six sectors as accessible tabs (arrow keys work). Each shows the thesis, what he looks for, the stage, the share of focus and the related companies.
  4. **Portfolio.** His 9 real ventures, with logos or monogram tiles, role, year and sector. Filters: Founded, Built & run, Invested. Live brand sites open in a new tab.
  5. **Track record.** An animated bar chart and a timeline, CUPP and London included.
  6. **Process.** Four steps with timings, plus a terms strip (stage, role, markets, co-investors).
  7. **Testimonials** (placeholders, see below).
  8. **Notes.** Three insight cards, marked "Full note coming soon".
  9. **Pitch CTA and footer**, with a short "what to include" list and a no-advice disclaimer.
- **Motion.** A short GSAP intro: the headline rises line by line, the chart draws itself and the bars grow. Sections reveal on scroll and numbers count up. The old scroll lock during the intro is gone. Everything is switched off under `prefers-reduced-motion`.
- **Housekeeping.** New favicon and apple-touch icon from the monogram, updated meta and OG tags, and the unused font packages removed. All copy is in `src/content/site.ts`.

## Please check / decide before going live

1. **Email is still blank.** Set `contact.email` in `src/content/site.ts`. Until then the pitch buttons just jump to the contact section.
2. **The testimonials are invented examples**, attributed to roles only (no names). Replace them with real, approved quotes or delete the section (`<Testimonials />` in `src/App.tsx`).
3. **"50+ factory & supplier relationships"** is an estimate. Confirm it with Ahmad.
4. **The Process timings, terms and sector "share of focus" percentages** are plausible defaults. Confirm them with Ahmad.
5. **The Notes are only titles and excerpts.** Keep them as "coming soon" or remove the section.
6. Test on a real phone. In the preview the mobile menu, the filters (2×2 on phones) and the sector tabs (swipeable on phones) all worked.

Verified: `npm run build` passes, and the page was checked at 1440px and 375px wide.
