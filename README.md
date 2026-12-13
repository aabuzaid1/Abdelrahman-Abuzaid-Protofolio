# Abdelrahman Abuzaid — Personal Portfolio

Bilingual (`EN` / `AR`, `LTR` / `RTL`) portfolio for **Abdelrahman Abuzaid** (`@a.abuzaid06`) — Software Engineering student (ASU, 2028), part-time IT Technical Support Specialist at Ruwwad Al-Tanmeya, Web3 & Digital Sovereignty systems builder (`Fed3`), AI-assisted full-stack engineer, and programmatic motion creator (`Nawah Studio`).

## Tech Stack
- **Framework:** Next.js 16 (App Router) · React 19 · TypeScript
- **Styling:** Tailwind CSS v4 (Velvet Crimson tokens: `#14090E`, `#240E17`, `#3B0D1D`, `#F5B749`, `#FAF6F0`)
- **Typography:** `Bodoni Moda` (EN display), `IBM Plex Sans` (EN text), `IBM Plex Sans Arabic` (AR)
- **Motion:** Framer Motion + Lenis smooth scroll. Each section has its own motion idea:
  - Hero: one load sequence (portrait curtain, words rising from a mask), then recedes as the next section slides over it
  - What I do: pinned scene, verb slot-swap + self-drawing line illustrations (`OfferArt.tsx`)
  - How I work: vertical scroll drives a horizontal track; background shifts plum → velvet
  - Work: stacking cards that settle back and dim
  - Motion: three reel columns travelling against each other
  - Experience: gold thread fills the timeline, numbers count in
  - Beliefs: words brighten as you read; tool belt reacts to scroll speed
  - Contact: gold footer revealed under the page like a curtain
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
