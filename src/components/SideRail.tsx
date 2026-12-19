'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { getText } from '@/lib/content';
import { navCopy } from '@/lib/story';
import { scrollToY } from './motion/SmoothScroll';
import { hash } from './paper/Paper';

/**
 * A paper ruler on the edge of the page.
 * The ruler marks where each chapter really starts, a gold marker reads how far you are,
 * and the name of the next chapter waits at the foot of the staff, climbs it as you scroll,
 * and turns the corner into the heading. On phones it is a slim staff with the name riding it.
 */

// Torn all round, in px across and % along, so it fits any height
const RULER = (() => {
  const n = 60;
  const j = (i: number, k: number) => (2.2 + hash(i * 3.7 + k) * 2.4).toFixed(1);
  const left = Array.from({ length: n + 1 }, (_, i) => `${j(i, 1)}px ${((i / n) * 100).toFixed(1)}%`);
  const right = Array.from({ length: n + 1 }, (_, i) => `calc(100% - ${j(i, 9)}px) ${(100 - (i / n) * 100).toFixed(1)}%`);
  return `polygon(${[...left, ...right].join(',')})`;
})();

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (t: number) => t * t * (3 - 2 * t);

type Geo = {
  desk: boolean;
  rtl: boolean;
  W: number;
  H: number;
  d: string;
  Lt: number;
  Lh: number;
  La: number;
  Lv: number;
  railX: number;
  y0: number;
  y1: number;
};

function geometry(desk: boolean, rtl: boolean, H: number): Geo {
  if (desk) {
    const W = 300;
    const hy = 58;
    const R = 24;
    const lane = rtl ? 84 : W - 84;
    const railX = rtl ? 16 : W - 16;
    const Lh = W - 84 - R;
    const La = (Math.PI * R) / 2;
    const Lv = H - hy - R;
    const d = rtl
      ? `M${lane} ${H} V${hy + R} A${R} ${R} 0 0 1 ${lane + R} ${hy} H${W}`
      : `M0 ${hy} H${lane - R} A${R} ${R} 0 0 1 ${lane} ${hy + R} V${H}`;
    return { desk, rtl, W, H, d, Lt: Lh + La + Lv, Lh, La, Lv, railX, y0: hy + R + 30, y1: H - 6 };
  }
  const W = 34;
  const lane = rtl ? 11 : W - 11;
  const railX = rtl ? 3 : W - 3;
  const d = rtl ? `M${lane} ${H} V0` : `M${lane} 0 V${H}`;
  return { desk, rtl, W, H, d, Lt: H, Lh: 0, La: 0, Lv: H, railX, y0: 0, y1: H };
}

/** Where along the path a label sits for a given stage s: -1 hidden, 0 waiting, 1 heading, 2 past. */
function offsetAt(g: Geo, s: number, len: number) {
  let hidden: number, waiting: number, rest: number, past: number;
  if (g.desk && !g.rtl) {
    // text-anchor end: the offset is where the word ends
    hidden = g.Lt + len + 6;
    waiting = g.Lt;
    rest = g.Lh - 10;
    past = rest;
  } else if (g.desk) {
    hidden = -len - 6;
    waiting = 0;
    rest = g.Lv + g.La + 10;
    past = rest;
  } else if (!g.rtl) {
    hidden = g.Lt + 6;
    waiting = g.Lt - len;
    rest = 4;
    past = -len - 6;
  } else {
    hidden = -len - 6;
    waiting = 0;
    rest = g.Lt - len - 4;
    past = g.Lt + 6;
  }
  if (s <= 0) return lerp(hidden, waiting, clamp(s + 1));
  if (s <= 1) return lerp(waiting, rest, smooth(clamp(s)));
  return lerp(rest, past, smooth(clamp(s - 1)));
}

export default function SideRail() {
  const { language, isRTL } = useLanguage();
  const items = navCopy.items;
  const n = items.length;

  const boxRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const [desk, setDesk] = useState(true);
  const [H, setH] = useState(0);
  const [marks, setMarks] = useState<number[]>([]);

  const tops = useRef<number[]>([]);
  const lens = useRef<number[]>([]);
  const labelRefs = useRef<(SVGGElement | null)[]>([]);
  const textRefs = useRef<(SVGTextElement | null)[]>([]);
  const pathRefs = useRef<(SVGTextPathElement | null)[]>([]);
  const numRefs = useRef<(SVGGElement | null)[]>([]);
  const measureRef = useRef<SVGTextElement>(null);
  const markerRef = useRef<SVGGElement>(null);
  const readoutRef = useRef<SVGTextElement>(null);
  const frame = useRef(0);

  const g = useMemo(() => (H > 0 ? geometry(desk, isRTL, H) : null), [desk, isRTL, H]);
  const baseFont = desk ? 12 : 10;

  // Size of the staff and which layout to use
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const onMq = () => setDesk(mq.matches);
    onMq();
    mq.addEventListener('change', onMq);
    const box = boxRef.current;
    const ro = new ResizeObserver(() => box && setH(Math.round(box.clientHeight)));
    if (box) ro.observe(box);
    return () => {
      mq.removeEventListener('change', onMq);
      ro.disconnect();
    };
  }, []);

  const update = useCallback(() => {
    frame.current = 0;
    if (!g) return;
    // Read layout first, then write: reading after the writes below would force a second layout every frame
    const y = window.scrollY;
    const vh = window.innerHeight;
    const max = Math.max(1, document.documentElement.scrollHeight - vh);
    const main = document.querySelector('main');
    const mainBottom = main ? main.getBoundingClientRect().bottom : Infinity;
    const p = clamp(y / max);

    // How far each chapter has come in: 0 when its top meets the bottom edge, 1 when it reaches 45% height
    const e = tops.current.map((t, i) => (i === 0 ? 1 : clamp((vh - (t - y)) / (vh * 0.55))));
    let active = 0;
    tops.current.forEach((t, i) => {
      if (t - y <= vh * 0.45) active = i;
    });

    for (let i = 0; i < n; i++) {
      const gEl = labelRefs.current[i];
      const tEl = textRefs.current[i];
      const tp = pathRefs.current[i];
      if (!gEl || !tEl || !tp) continue;
      const s = (i === 0 ? 1 : e[i - 1]) - 1 + e[i] + (e[i + 1] ?? 0) + (e[i + 2] ?? 0);
      if (s <= -1 || s >= 3 || (!g.desk && s >= 2)) {
        gEl.style.opacity = '0';
        continue;
      }
      let font = baseFont;
      let opacity: number;
      let lift = 0;
      if (g.desk) {
        if (s <= 1) font = lerp(12, 30, smooth(clamp((s - 0.62) / 0.38)));
        else font = lerp(30, 13, smooth(clamp(s - 1)));
        lift = s <= 1 ? 0 : s <= 2 ? lerp(0, -38, smooth(s - 1)) : lerp(-38, -58, s - 2);
        opacity = s <= 0 ? lerp(0, 0.5, s + 1) : s <= 1 ? lerp(0.5, 1, s) : s <= 2 ? lerp(1, 0.42, s - 1) : lerp(0.42, 0, s - 2);
      } else {
        opacity = s <= 0 ? lerp(0, 0.5, s + 1) : s <= 1 ? lerp(0.5, 1, s) : lerp(1, 0, clamp((s - 1) * 1.6));
      }
      const len = (lens.current[i] ?? 60) * (font / baseFont);
      tEl.style.fontSize = `${font}px`;
      tp.setAttribute('startOffset', offsetAt(g, s, len).toFixed(1));
      gEl.setAttribute('transform', `translate(0 ${lift.toFixed(1)})`);
      gEl.style.opacity = opacity.toFixed(3);
    }

    // Marker and readout
    const my = lerp(g.y0, g.y1, p);
    markerRef.current?.setAttribute('transform', `translate(0 ${my.toFixed(1)})`);
    const txt = `${String(Math.round(p * 100)).padStart(3, '0')}%`;
    if (readoutRef.current && readoutRef.current.textContent !== txt) readoutRef.current.textContent = txt;

    // Chapter numbers: the current one in gold, any too close to the readout step aside
    numRefs.current.forEach((el, i) => {
      if (!el) return;
      const ty = lerp(g.y0, g.y1, clamp(tops.current[i] / max));
      el.dataset.on = String(i === active);
      el.style.opacity = Math.abs(ty - my) < 16 ? '0' : '1';
    });

    // Over light paper (the offers sheet, the gold footer) the heading is printed in ink
    const light =
      mainBottom < 150 ||
      Array.from(document.querySelectorAll('[data-light]')).some((el) => {
        const r = el.getBoundingClientRect();
        return r.top < 150 && r.bottom > 150;
      });
    rootRef.current?.classList.toggle('on-light', light);
  }, [g, n, baseFont]);

  const schedule = useCallback(() => {
    if (!frame.current) frame.current = requestAnimationFrame(update);
  }, [update]);

  // Measure chapter positions and label widths
  useEffect(() => {
    const measure = () => {
      const y = window.scrollY;
      tops.current = items.map((it, i) => {
        if (i === 0) return 0;
        const el = document.getElementById(it.id);
        return el ? el.getBoundingClientRect().top + y : 0;
      });
      const m = measureRef.current;
      if (m) {
        lens.current = items.map((it) => {
          m.textContent = getText(it.label, language);
          return m.getComputedTextLength();
        });
      }
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setMarks(tops.current.map((t) => clamp(t / max)));
      schedule();
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    document.fonts?.ready.then(measure);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      ro.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (frame.current) cancelAnimationFrame(frame.current);
      frame.current = 0;
    };
  }, [items, language, schedule, g]);

  // Drag along the staff to travel the page
  const dragging = useRef(false);
  const seek = (clientY: number) => {
    const box = boxRef.current;
    if (!box || !g) return;
    const r = box.getBoundingClientRect();
    const p = clamp((clientY - r.top - g.y0) / (g.y1 - g.y0));
    const max = document.documentElement.scrollHeight - window.innerHeight;
    scrollToY(p * max, true);
  };

  const ink = 'var(--rail-ink)';
  const dim = 'var(--rail-tick)';
  const accent = 'var(--ink)';
  const numX = g ? (g.rtl ? g.railX + 18 : g.railX - 18) : 0;
  const tickDir = g?.rtl ? 1 : -1;

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="side-rail pointer-events-none fixed end-0 top-[80px] bottom-4 z-30 w-[34px] print:hidden md:bottom-16 md:w-[300px]"
    >
      <div ref={boxRef} className="absolute inset-0">
        {g && (
          <svg width={g.W} height={g.H} viewBox={`0 0 ${g.W} ${g.H}`} direction="ltr" className="absolute end-0 top-0 overflow-visible">
            <defs>
              <path id={`rail-path-${g.desk ? 'd' : 'm'}`} d={g.d} />
            </defs>

            {/* the ruler: a strip of ivory paper, printed in ink */}
            <foreignObject x={g.rtl ? 0 : g.desk ? g.W - 52 : g.W - 21} y={g.y0 - 16} width={g.desk ? 52 : 21} height={g.y1 - g.y0 + 26} className="overflow-visible">
              <div className="lift-1 h-full">
                <div className="stock-ivory torn h-full" style={{ ['--tear' as string]: RULER }} />
              </div>
            </foreignObject>
            {Array.from({ length: g.desk ? 51 : 0 }).map((_, k, arr) => {
              const ty = lerp(g.y0, g.y1, k / (arr.length - 1));
              const major = g.desk ? k % 5 === 0 : k % 5 === 0;
              const len = g.desk ? (major ? 9 : 5) : major ? 7 : 4;
              return (
                <line
                  key={k}
                  x1={g.railX}
                  x2={g.railX + tickDir * len}
                  y1={ty}
                  y2={ty}
                  stroke={dim}
                  strokeOpacity={major ? 0.9 : 0.5}
                  strokeWidth="1"
                />
              );
            })}

            {/* where each chapter starts */}
            {marks.map((m, i) => {
              const ty = lerp(g.y0, g.y1, m);
              return (
                <g key={i} ref={(el) => void (numRefs.current[i] = el)} className="rail-num transition-opacity duration-300">
                  <line x1={g.railX} x2={g.railX + tickDir * (g.desk ? 14 : 4)} y1={ty} y2={ty} strokeWidth="1.25" />
                  {g.desk && (
                    <text x={numX} y={ty + 3} textAnchor={g.rtl ? 'start' : 'end'} fontSize="9.5" className="tnum">
                      {String(i + 1).padStart(2, '0')}
                    </text>
                  )}
                </g>
              );
            })}

            {/* chapter names riding the path */}
            {items.map((it, i) => (
              <g key={it.id} ref={(el) => void (labelRefs.current[i] = el)} style={{ opacity: 0 }}>
                <text
                  ref={(el) => void (textRefs.current[i] = el)}
                  className={`display ${g.desk ? 'rail-label' : ''}`}
                  fill={g.desk ? ink : 'var(--ink)'}
                  stroke={g.desk ? undefined : 'none'}
                  fontSize={baseFont}
                  textAnchor={g.desk && !g.rtl ? 'end' : 'start'}
                  dominantBaseline={g.desk ? 'auto' : 'middle'}
                >
                  <textPath ref={(el) => void (pathRefs.current[i] = el)} href={`#rail-path-${g.desk ? 'd' : 'm'}`} startOffset="0">
                    {getText(it.label, language)}
                  </textPath>
                </text>
              </g>
            ))}
            <text ref={measureRef} className="display" fontSize={baseFont} x="-9999" y="-9999" />

            {/* where you are */}
            <g ref={markerRef}>
              <line
                x1={g.railX}
                x2={g.railX + tickDir * (g.desk ? 32 : 11)}
                y1="0"
                y2="0"
                stroke={accent}
                strokeWidth="1.5"
              />
              <circle cx={g.railX} cy="0" r={g.desk ? 4.5 : 3} fill="var(--leaf)" stroke={accent} strokeWidth="1.2" />
              {g.desk && (
                <>
                  {/* a gold paper flag that rides the ruler */}
                  <path d={g.rtl ? 'M50 0 L58 -9 H98 V9 H58 Z' : `M${g.W - 50} 0 L${g.W - 58} -9 H${g.W - 98} V9 H${g.W - 58} Z`} fill="var(--leaf)" style={{ filter: 'drop-shadow(0 3px 3px rgba(15,5,8,.45))' }} />
                  <text ref={readoutRef} x={g.rtl ? 79 : g.W - 79} y="3.5" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={accent} className="tnum">
                    000%
                  </text>
                </>
              )}
            </g>
          </svg>
        )}

        {/* the staff is a scrubber on larger screens */}
        {g?.desk && (
          <div
            className="pointer-events-auto absolute end-0 w-[56px] cursor-ns-resize touch-none"
            style={{ top: g.y0 - 8, bottom: 0 }}
            data-cursor={getText(navCopy.rail, language)}
            onPointerDown={(ev) => {
              dragging.current = true;
              ev.currentTarget.setPointerCapture(ev.pointerId);
              seek(ev.clientY);
            }}
            onPointerMove={(ev) => dragging.current && seek(ev.clientY)}
            onPointerUp={() => (dragging.current = false)}
            onPointerCancel={() => (dragging.current = false)}
          />
        )}
      </div>
    </div>
  );
}
