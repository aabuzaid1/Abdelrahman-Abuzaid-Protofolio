'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { useReducedMotion } from './motion/primitives';
import { useLanguage } from '@/context/LanguageContext';
import { common, getText } from '@/lib/content';
import { Cloud, Paper, Stamp, Sun } from './paper/Paper';

type P = { x: number; y: number; px: number; py: number };

const SEGMENTS = 14;
const GRAVITY = 0.55;
const DAMPING = 0.985;
const ITERATIONS = 24;
const MAX_V = 28;
const PIN = 92;

const copy = {
  role: { en: 'Software engineer', ar: 'مهندس برمجيات' },
  org: { en: 'IT, Ruwwad Al-Tanmeya', ar: 'الدعم الفني، رواد التنمية' },
  place: { en: 'Amman, Jordan', ar: 'عمّان، الأردن' },
  drag: { en: 'Drag me', ar: 'اسحبني' },
  id: { en: 'Staff', ar: 'فريق' },
};

/**
 * The portrait as a paper staff badge on a strap of punched tape. A small verlet rope simulation:
 * it drops in on load, swings, and can be grabbed and thrown with mouse or finger.
 * Everything is written straight to the DOM each frame, React only renders once.
 */
export default function Badge() {
  const { language } = useLanguage();
  const reduce = useReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);
  // edge, face, sprocket holes, two rows of bits
  const strap = useRef<(SVGPathElement | null)[]>([]);
  const svg = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const root = box.current;
    const el = card.current;
    if (!root || !el) return;

    let w = root.clientWidth;
    let h = root.clientHeight;
    let seg = 0;
    let pts: P[] = [];
    let raf = 0;
    let cardW = el.offsetWidth;
    // The simulation sleeps once the badge is at rest or off screen, and wakes on touch or resize
    let visible = true;
    let still = 0;
    let drag: { id: number; ox: number; oy: number; x: number; y: number } | null = null;
    let tilt = 0;
    let angle = 0;

    // Pinned to the desk just under the menu bar
    const anchor = () => ({ x: w / 2, y: PIN });

    const layout = (drop: boolean) => {
      w = root.clientWidth;
      h = root.clientHeight;
      cardW = el.offsetWidth;
      const cardH = el.offsetHeight;
      const length = Math.max(70, h - cardH - Math.min(90, h * 0.1) - PIN);
      seg = length / SEGMENTS;
      const a = anchor();
      pts = Array.from({ length: SEGMENTS + 1 }, (_, i) => {
        // On load the badge is held out to the side on a taut strap, then let go
        const x = drop ? a.x + Math.sin(0.85) * i * seg : a.x;
        const y = drop ? a.y + Math.cos(0.85) * i * seg : a.y + i * seg;
        return { x, y, px: x, py: y };
      });
    };

    const step = () => {
      const a = anchor();
      for (let i = 1; i < pts.length; i++) {
        const p = pts[i];
        // Clamp speed so a hard throw swings wide but never flies off the page
        const vx = Math.max(-MAX_V, Math.min(MAX_V, (p.x - p.px) * DAMPING));
        const vy = Math.max(-MAX_V, Math.min(MAX_V, (p.y - p.py) * DAMPING));
        p.px = p.x;
        p.py = p.y;
        p.x += vx;
        p.y += vy + GRAVITY;
      }
      const last = pts[pts.length - 1];
      if (drag) {
        last.x = drag.x - drag.ox;
        last.y = drag.y - drag.oy;
      }
      for (let k = 0; k < ITERATIONS; k++) {
        pts[0].x = a.x;
        pts[0].y = a.y;
        for (let i = 0; i < pts.length - 1; i++) {
          const p1 = pts[i];
          const p2 = pts[i + 1];
          const dx = p2.x - p1.x;
          const dy = p2.y - p1.y;
          const d = Math.hypot(dx, dy) || 0.0001;
          const diff = (d - seg) / d;
          const fixed1 = i === 0;
          const fixed2 = i + 1 === pts.length - 1 && !!drag;
          if (fixed1 && fixed2) continue;
          const m1 = fixed1 ? 0 : fixed2 ? 1 : 0.5;
          const m2 = fixed2 ? 0 : fixed1 ? 1 : 0.5;
          p1.x += dx * diff * m1;
          p1.y += dy * diff * m1;
          p2.x -= dx * diff * m2;
          p2.y -= dy * diff * m2;
        }
        if (drag) {
          last.x = drag.x - drag.ox;
          last.y = drag.y - drag.oy;
        }
      }
    };

    const draw = () => {
      const last = pts[pts.length - 1];
      const prev = pts[pts.length - 3];
      const target = (-Math.atan2(last.x - prev.x, last.y - prev.y) * 180) / Math.PI;
      angle += (target - angle) * 0.35;
      const vx = last.x - last.px;
      tilt += (Math.max(-38, Math.min(38, vx * 3.2)) - tilt) * 0.15;
      el.style.transform = `translate3d(${last.x - cardW / 2}px, ${last.y - 6}px, 0) rotate(${angle}deg) rotateY(${tilt}deg)`;
      // Smooth strap through the points (quadratic midpoints), shifted sideways for each row of holes
      const trace = (off: number) => {
        const q = pts.map((pt, i) => {
          const a = pts[Math.max(0, i - 1)];
          const b = pts[Math.min(pts.length - 1, i + 1)];
          const l = Math.hypot(b.x - a.x, b.y - a.y) || 1;
          return { x: pt.x - ((b.y - a.y) / l) * off, y: pt.y + ((b.x - a.x) / l) * off };
        });
        let d = `M ${q[0].x} ${q[0].y}`;
        for (let i = 1; i < q.length - 1; i++) {
          d += ` Q ${q[i].x} ${q[i].y} ${(q[i].x + q[i + 1].x) / 2} ${(q[i].y + q[i + 1].y) / 2}`;
        }
        return `${d} L ${q[q.length - 1].x} ${q[q.length - 1].y}`;
      };
      const mid = trace(0);
      [mid, mid, mid, trace(8), trace(-8)].forEach((d, i) => strap.current[i]?.setAttribute('d', d));
      svg.current?.setAttribute('viewBox', `0 0 ${w} ${h}`);
      return Math.abs(target - angle) + Math.abs(tilt);
    };

    const motionLeft = () => {
      let m = 0;
      for (let i = 1; i < pts.length; i++) {
        const p = pts[i];
        m = Math.max(m, Math.abs(p.x - p.px), Math.abs(p.y - p.py));
      }
      return m;
    };

    const tick = () => {
      raf = 0;
      step();
      const settle = draw();
      // Rest for ~half a second with no visible movement: stop until something wakes it
      still = !drag && motionLeft() < 0.02 && settle < 0.02 ? still + 1 : 0;
      if (still > 30 || !visible || document.hidden) return;
      raf = requestAnimationFrame(tick);
    };

    const wake = () => {
      still = 0;
      if (!raf && !reduce && visible && !document.hidden) raf = requestAnimationFrame(tick);
    };

    layout(!reduce);
    if (reduce) {
      for (let i = 0; i < 200; i++) step();
      draw();
    } else {
      raf = requestAnimationFrame(tick);
    }

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) wake();
    });
    io.observe(root);
    document.addEventListener('visibilitychange', wake);

    const local = (e: PointerEvent) => {
      const r = root.getBoundingClientRect();
      // The hero scales while scrolling; map back to unscaled box units
      const sx = root.clientWidth / r.width;
      const sy = root.clientHeight / r.height;
      return { x: (e.clientX - r.left) * sx, y: (e.clientY - r.top) * sy };
    };
    const down = (e: PointerEvent) => {
      if (reduce) return;
      const p = local(e);
      const last = pts[pts.length - 1];
      drag = { id: e.pointerId, ox: p.x - last.x, oy: p.y - last.y, x: p.x, y: p.y };
      wake();
      el.setPointerCapture(e.pointerId);
      el.dataset.dragging = 'true';
    };
    const move = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      const p = local(e);
      drag.x = Math.max(-w * 0.6, Math.min(w * 1.2, p.x));
      drag.y = Math.max(0, Math.min(h * 1.1, p.y));
    };
    const up = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      drag = null;
      delete el.dataset.dragging;
    };
    el.addEventListener('pointerdown', down);
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);

    const ro = new ResizeObserver(() => {
      if (Math.abs(root.clientWidth - w) > 2 || Math.abs(root.clientHeight - h) > 2) {
        layout(false);
        if (reduce) {
          for (let i = 0; i < 200; i++) step();
          draw();
        } else {
          wake();
        }
      }
    });
    ro.observe(root);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', wake);
      el.removeEventListener('pointerdown', down);
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerup', up);
      el.removeEventListener('pointercancel', up);
    };
  }, [reduce]);

  const hole = { fill: 'none', stroke: '#341d23', strokeLinecap: 'round' } as const;
  const path = (i: number) => (el: SVGPathElement | null) => void (strap.current[i] = el);

  return (
    <div ref={box} className="pointer-events-none absolute inset-0 [perspective:1200px]">
      <svg ref={svg} className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true" style={{ filter: 'drop-shadow(0 8px 8px rgba(15,5,8,.45))' }}>
        <path ref={path(0)} fill="none" stroke="#fbf7ef" strokeWidth="32" />
        <path ref={path(1)} fill="none" stroke="#e6dcca" strokeWidth="28" />
        <path ref={path(2)} {...hole} strokeWidth="2.4" strokeDasharray="0 12" />
        <path ref={path(3)} {...hole} strokeWidth="5.6" strokeDasharray="0 12 0 24 0 12 0 12 0 36" />
        <path ref={path(4)} {...hole} strokeWidth="5.6" strokeDasharray="0 24 0 12 0 12 0 36 0 12" />
      </svg>
      <span
        aria-hidden="true"
        className="stock-gold absolute left-1/2 -ml-[23px] grid h-[46px] w-[46px] place-items-center rounded-full shadow-[0_6px_8px_rgba(15,5,8,0.5)]"
        style={{ top: PIN - 23 }}
      >
        <span className="h-[14px] w-[14px] rounded-full bg-fibre shadow-[inset_0_2px_3px_rgba(15,5,8,0.45)]" />
      </span>

      <div
        ref={card}
        data-cursor={getText(copy.drag, language)}
        className="pointer-events-auto absolute left-0 top-0 w-[200px] md:w-[clamp(216px,23vw,310px)] origin-top cursor-grab touch-none select-none will-change-transform data-[dragging=true]:cursor-grabbing [transform-style:preserve-3d]"
        style={{ transform: 'translate3d(-999px,-999px,0)' }}
      >
        <Paper tear="card-b" lift={2} className="px-4 pb-4 pt-9">
          {/* The punched hole the strap runs through, with its gold reinforcement ring */}
          <span className="stock-gold absolute left-1/2 top-2 grid h-6 w-6 -translate-x-1/2 place-items-center rounded-full" aria-hidden="true">
            <span className="h-3 w-3 rounded-full bg-ink" />
          </span>

          <div className="relative">
            <div className="stock-velvet torn tear-card-c absolute inset-0" aria-hidden="true" />
            <div className="relative aspect-[4/4.5] overflow-hidden">
              <Sun className="absolute left-1/2 top-[7%] w-[92%] -translate-x-1/2" />
              <Cloud id="badge-a" className="absolute -left-[16%] top-[17%] w-[52%]" />
              <Cloud id="badge-b" className="absolute -right-[14%] top-[6%] w-[42%] -scale-x-100" />
              <Image
                src="/paper/portrait.webp"
                alt={getText(common.name, language)}
                width={929}
                height={736}
                priority
                draggable={false}
                sizes="420px"
                className="absolute bottom-0 left-1/2 w-[124%] max-w-none -translate-x-[49%] drop-shadow-[0_6px_6px_rgba(15,5,8,0.5)]"
              />
            </div>
            <Stamp className="absolute -bottom-5 -end-5 h-[78px] w-[66px] rotate-[9deg]">
              <span className="display text-[24px] leading-none text-gold" dir="ltr">
                A.
              </span>
              <span className="mt-1 text-[9px] text-ivory">{getText(copy.id, language)}</span>
            </Stamp>
          </div>

          <div className="px-1 pt-4 pe-14">
            <p className="text-[15px] font-semibold leading-tight sm:text-[16px]">{getText(common.name, language)}</p>
            <p className="mt-1 text-[12.5px] leading-snug text-ink-2">{getText(copy.role, language)}</p>
            <p className="text-[12.5px] leading-snug text-ink-2">{getText(copy.org, language)}</p>
          </div>
          <div className="mt-3 flex items-center justify-between border-t border-dashed border-ink/35 px-1 pt-3 text-[11px] text-ink-2" dir="ltr">
            <span>AMM / 2026</span>
            <span className="flex h-3.5 items-end gap-[2px]" aria-hidden="true">
              {[3, 1, 2, 1, 3, 2, 1, 1, 3, 1, 2, 3, 1, 2, 1, 3].map((b, i) => (
                <span key={i} className="block h-full bg-ink" style={{ width: b }} />
              ))}
            </span>
          </div>
        </Paper>
      </div>
    </div>
  );
}
