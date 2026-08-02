# Portfolio — Senior Product Designer

A React + Vite + Tailwind CSS portfolio template. Warm gallery palette, Fraunces/Inter Tight
type pairing, subtle scroll motion, and a case-study template built around
Problem → Key Decisions → Outcome.

All names, companies, and case studies are placeholders — replace them with your own
before publishing.

## Stack

- React 18 + TypeScript + Vite
- Tailwind CSS v4 (CSS-first `@theme` config in `src/index.css`)
- shadcn/ui-style components (Button, Badge, Sheet, Separator) built on Radix primitives
- React Router v6
- Framer Motion for scroll reveals

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:5173.

## Replacing placeholder content

- `src/data/site.ts` — your name, role, companies, socials, nav, experience, skills.
- `src/data/caseStudies.ts` — case studies. Each has `problem`, `decisions`, and `outcome`
  sections — keep that structure, it's intentional (see the "why" note in the file).
- `src/components/CaseStudyCover.tsx` / `PortraitFrame.tsx` — abstract placeholder art.
  Swap these usages for real screenshots/photos when you have them (an `<img>` with the
  same `className` sizing will drop in cleanly).
- `public/favicon.svg` — swap for your own mark.

## Build

```bash
npm run build   # outputs to dist/
npm run preview # preview the production build locally
```

## Deploying to Vercel

This is a static SPA. `vercel.json` already includes the rewrite needed so client-side
routes (e.g. `/work/some-case-study`) resolve correctly on refresh/direct load.

1. Push this project to a Git repository.
2. In Vercel, "Add New Project" → import the repo.
3. Framework preset: **Vite**. Build command: `npm run build`. Output directory: `dist`.
4. Deploy.

Or via CLI:

```bash
npm i -g vercel
vercel
```
