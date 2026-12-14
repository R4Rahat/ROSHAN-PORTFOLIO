# Roshan Khan — Portfolio

React + Tailwind CSS portfolio for Roshan Khan (influencer & performance
marketing), restyled after the supplied reference design: black crumpled-paper
background, huge white display type with overlapping gold script, gold squiggle
doodles, paper-sheet skills section and a torn-paper contact footer.

All copy is taken from the original `portfolio.html` (kept in this folder for
reference). Scroll progress bar, cursor glow, typewriter roles, count-up
stats, scroll reveals and card tilt are ported from that page.

## Run

```bash
npm install
npm run dev      # develop
npm run build    # production build
```

## Changing photos

Every image lives in **`src/data/images.js`** — edit that one file:

- `heroPortrait` — hero photo
- `aboutPortrait` — “Hello I’m Roshan” photo
- `gallery` — “Beyond the brief” photos
- `niches` — the six creator-niche collage tiles (placeholder studio photos:
  replace with your own campaign/creator images)

Your two photos from `portfolio.html` were extracted to `public/images/`
(`photo-1.jpg`, `photo-2.jpg`). Drop new files in `public/images/` and point
the entries at them, or paste any image URL.
