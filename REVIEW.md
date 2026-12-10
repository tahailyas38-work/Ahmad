# Ahmad Amir site

Run it with `npm run dev -- --port 5187`, then open http://localhost:5187.

## Structure
- All copy, links and photo choices are in `src/content/site.ts`.
- One component per section in `src/components`, in page order:
  Hero → Reveal → Companies → Ventures → HowIWork (Before the company + How I work) → Journey → Places → Contact → Footer.
- Every scroll-linked effect runs in one loop in `src/components/useScrollFx.ts`. It finds elements by `data-*` attributes.
- Styles are in `src/styles/global.css`. There is one dark surface (`.dark`), one light surface (`.light`) and one dot texture.

## Scroll sequence (desktop)
1. The hero card shrinks to the centre and fades.
2. The mark draws its outline, fills from the ground up, then the two rows of text slide in behind it.
3. The statement lights up word by word over a looping logo strip.
4. My businesses: the outer columns stay put while the photos scroll. The business nearest the centre is active, and clicking a name scrolls to its photo.
5. Before the company stays pinned while How I work rises over it. The cards settle at their tilt and straighten on hover.
6. My journey stays pinned while its cards slide sideways.
7. On the photo wall, each photo drifts at its own speed.

Under 900px the pins give way to plain stacks: the businesses become captioned photos and the journey becomes a swipe row. Under reduced motion every effect shows its end state.

## Still to fill in
`links.email` and `links.linkedin` in `src/content/site.ts` are blank. While they are blank, email buttons go to the contact section and LinkedIn links are hidden.
