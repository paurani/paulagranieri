# Sandbox images

Same convention as case study covers: drop files here named after each experiment's
`slug` (from `src/i18n/sandbox.ts`), and they'll appear automatically. Tries `.jpg`,
`.png`, `.jpeg`, then `.webp`, and falls back to the abstract placeholder art if none
are found yet.

- `greenhouse-rebrand.jpg`
- `habit-tracker.jpg`
- `wall-label-generator.jpg`
- `notification-tone-tester.jpg`

Recommended: at least 1600×1000px (16:10), landscape — it's cropped with `object-cover`.

Note: the English and Spanish sandbox entries are matched by `slug`, not by content —
right now item 1 (`greenhouse-rebrand`) has different EN/ES copy (the Spanish side still
describes a "type scale explorer"). Worth a copy pass if you want them describing the
same project in both languages; just ask.
