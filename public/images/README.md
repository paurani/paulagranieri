# Adding your own images

Drop files in here with the exact names below — no code changes needed. The site checks
for `.jpg`, `.png`, `.jpeg`, then `.webp` in that order, and falls back to the abstract
placeholder art automatically if a file isn't found yet.

## Case study covers

Save into `public/images/case-studies/`, named after each case study's `slug` (from
`src/i18n/caseStudies.ts`):

- `wallet-integration.jpg`
- `community-k12.jpg`
- `merchant-business.jpg`
- `management-tool.jpg`
- `flowstate.jpg`
- `rain-ops.jpg`

Used both in the grid cards (Home/Work) and the case study detail hero. Recommended: at
least 1600×900px (16:9), landscape, since it's cropped with `object-cover` — keep the
important part of the screenshot centered vertically so it survives cropping on mobile.

If you add or rename a case study, its `slug` field (in `caseStudies.ts`) is what the
filename must match.

## About page portrait

Save as `public/images/portrait.jpg` (or `.png`/`.webp`). Recommended: at least 800×1000px
(4:5 portrait crop), since it's also cropped with `object-cover`.

## Notes

- Keep files reasonably compressed (a few hundred KB, not multiple MB) — this is a static
  site with no image optimization pipeline built in.
- This `README.md` is just documentation and isn't rendered anywhere; delete it whenever.
