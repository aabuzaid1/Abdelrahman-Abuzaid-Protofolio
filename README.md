# Abdelrahman Abuzaid — Personal Portfolio

Bilingual (`EN` / `AR`, `LTR` / `RTL`) portfolio for **Abdelrahman Abuzaid** (`@a.abuzaid06`) — Software Engineering student (ASU, 2028), part-time IT Technical Support Specialist at Ruwwad Al-Tanmeya, Web3 & Digital Sovereignty systems builder (`Fed3`), AI-assisted full-stack engineer, and programmatic motion creator (`Nawah Studio`).

## Tech Stack
- **Framework:** Next.js 16 (App Router) · React 19 · TypeScript
- **Styling:** Tailwind CSS v4, paper-collage look (`#341D23` velvet, `#261419` dark, `#CFA769` gold, `#EEE7DF` ivory, `#FBF7EF` torn fibre). `.stock-*` sets the paper, `.on-velvet` / `.on-ivory` / `.on-gold` flip the ink tokens to suit it.
- **Typography:** `Bodoni Moda` (EN display), `IBM Plex Sans` (EN text), `IBM Plex Sans Arabic` (AR)
- **Paper kit:** `src/components/paper/Paper.tsx` (sheets, ripped edges, tape, stamps, sun, cloud). Its assets are generated, do not edit them by hand:
  - `python scripts/build-textures.py` writes the stocks in `public/paper/*.webp`
  - `node scripts/build-paper.mjs` writes the torn edges in `src/app/paper-edges.css`
- **Motion:** Framer Motion + Lenis smooth scroll. Each section has its own motion idea:
  - Hero: a paper badge swings on a punched-tape strap in front of a turning sun
  - What I do: pinned scene, verb slot-swap + cut-paper scenes (`OfferArt.tsx`)
  - How I work: vertical scroll drives a horizontal track; punched tape is stamped at each step
  - Work: torn sheets that pile up
  - Motion: reel prints travelling against each other
  - Experience: punched tape unrolls down the timeline, stamps land on each entry
  - Beliefs: words brighten as you read; two tapes react to scroll speed
  - Contact: gold paper footer revealed under the torn page
- **Copy:** plain-language narrative in `src/lib/story.ts`; detailed case-study data in `src/lib/content.ts`

## Run Locally

```bash
npm install
npm run dev
```

## Verify

```bash
npm run lint
npm run build
```
