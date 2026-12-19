'use client';

import { useRef } from 'react';
import Image from 'next/image';
import type { Language } from '@/lib/content';
import { useOnScreen } from './motion/primitives';
import { hash } from './paper/Paper';

type Tile = { src: string; ratio: string; kind: { en: string; ar: string } };

const K = {
  reel: { en: 'Reel', ar: 'ريل' },
  post: { en: 'Post', ar: 'منشور' },
  slides: { en: 'Presentation', ar: 'عرض تقديمي' },
  print: { en: 'Print', ar: 'مطبوعات' },
  site: { en: 'Website', ar: 'موقع' },
  video: { en: 'Explainer video', ar: 'فيديو شرح' },
};

export const STUDIO_TILES: Tile[][] = [
  [
    { src: '/motion/binary-search-cover.png', ratio: '9/16', kind: K.reel },
    { src: '/studio/slide-cover.webp', ratio: '16/9', kind: K.slides },
    { src: '/studio/post-cover.webp', ratio: '4/5', kind: K.post },
    { src: '/studio/print-giftcard.webp', ratio: '900/292', kind: K.print },
  ],
  [
    { src: '/projects/fed3-home.webp', ratio: '16/10', kind: K.site },
    { src: '/studio/reel-mubader.webp', ratio: '9/16', kind: K.reel },
    { src: '/studio/print-insert.webp', ratio: '900/643', kind: K.print },
    { src: '/studio/slide-survey.webp', ratio: '16/9', kind: K.slides },
  ],
  [
    { src: '/studio/post-pillars.webp', ratio: '4/5', kind: K.post },
    { src: '/studio/video-shock.webp', ratio: '16/9', kind: K.video },
    { src: '/studio/reel-sadaqah.webp', ratio: '9/16', kind: K.reel },
    { src: '/projects/mutatawi-home.webp', ratio: '16/10', kind: K.site },
  ],
];

const SKILLS = [
  'Remotion', 'GSAP', 'Three.js', 'Manim', 'FFmpeg', 'WhisperX', 'Next.js', 'Expo', 'Supabase', 'Docker',
  'Playwright', 'Vitest', 'GitHub Actions', 'Sentry', 'PowerPoint', 'Word', 'PDF', 'Excel', 'Mermaid', 'Excalidraw',
];

/**
 * A wall of real things the studio has shipped. Three columns drift in opposite
 * directions forever, with the tools running along the bottom.
 */
export default function StudioWall({ language }: { language: Language }) {
  const ref = useRef<HTMLDivElement>(null);
  const onScreen = useOnScreen(ref, '0px');
  const playState = onScreen ? 'running' : 'paused';
  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 grid grid-cols-3 gap-4 px-4 [mask-image:linear-gradient(to_bottom,transparent,black_12%,black_80%,transparent)]" dir="ltr">
        {STUDIO_TILES.map((col, c) => (
          <div key={c} className="relative">
            <div
              className="flex flex-col gap-4 px-1"
              style={{
                animation: `wall-y ${46 + c * 9}s linear infinite`,
                animationDirection: c === 1 ? 'reverse' : 'normal',
                animationPlayState: playState,
              }}
            >
              {[...col, ...col].map((tile, i) => (
                <figure
                  key={i}
                  className="relative border-[5px] border-fibre bg-fibre shadow-[0_8px_10px_rgba(15,5,8,0.45)]"
                  style={{ transform: `rotate(${((hash((i % col.length) + c * 5) - 0.5) * 5).toFixed(2)}deg)` }}
                >
                  <div className="relative w-full" style={{ aspectRatio: tile.ratio }}>
                    <Image src={tile.src} alt="" fill sizes="(max-width: 768px) 33vw, 20vw" className="object-cover object-top" />
                  </div>
                  <figcaption className="absolute start-2 top-2 bg-fibre px-2 py-0.5 text-[10px] font-medium text-ink" dir={language === 'ar' ? 'rtl' : 'ltr'}>
                    {tile.kind[language]}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* The tools, running along the bottom */}
      <div className="absolute inset-x-0 bottom-0 stock-gold py-2.5 shadow-[0_-5px_8px_rgba(15,5,8,0.35)]" dir="ltr">
        <div className="flex w-max gap-6 whitespace-nowrap text-[12px] font-medium text-ink" style={{ animation: 'marquee 38s linear infinite', animationPlayState: playState }}>
          {[...SKILLS, ...SKILLS].map((s, i) => (
            <span key={i} className="flex items-center gap-6">
              {s}
              <span className={`h-1.5 w-1.5 rounded-full bg-ink`} />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
