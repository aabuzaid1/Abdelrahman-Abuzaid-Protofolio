'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { useReducedMotion } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import { common, getText } from '@/lib/content';

type P = { x: number; y: number; px: number; py: number };

const SEGMENTS = 14;
const GRAVITY = 0.55;
const DAMPING = 0.985;
const ITERATIONS = 24;
const MAX_V = 28;

const copy = {
  role: { en: 'Software engineer', ar: 'مهندس برمجيات' },
  org: { en: 'IT, Ruwwad Al-Tanmeya', ar: 'الدعم الفني، رواد التنمية' },
  place: { en: 'Amman, Jordan', ar: 'عمّان، الأردن' },
  drag: { en: 'Drag me', ar: 'اسحبني' },
  id: { en: 'Staff', ar: 'فريق' },
};

/**
 * The portrait as a staff badge on a lanyard. A small verlet rope simulation:
 * it drops in on load, swings, and can be grabbed and thrown with mouse or finger.
 * Everything is written straight to the DOM each frame, React only renders once.
 */
export default function Badge() {
  const { language } = useLanguage();
  const reduce = useReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const strap = useRef<SVGPathElement>(null);
  const strapText = useRef<SVGPathElement>(null);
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

    const anchor = () => ({ x: w / 2, y: -30 });

    const layout = (drop: boolean) => {
      w = root.clientWidth;
      h = root.clientHeight;
      cardW = el.offsetWidth;
      const cardH = el.offsetHeight;
      const length = Math.max(120, h - cardH - Math.min(110, h * 0.12) + 30);
      seg = length / SEGMENTS;
      const a = anchor();
      pts = Array.from({ length: SEGMENTS + 1 }, (_, i) => {
        // On load the strap starts pulled up and off to the side, then falls into place
        const x = drop ? a.x + (i / SEGMENTS) * w * 0.18 : a.x;
        const y = drop ? a.y - (SEGMENTS - i) * 2 - 200 * (i / SEGMENTS) : a.y + i * seg;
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
      return Math.abs(target - angle) + Math.abs(tilt);

      // Smooth strap through the points (quadratic midpoints)
      let d = `M ${pts[0].x} ${pts[0].y}`;
      for (let i = 1; i < pts.length - 1; i++) {
        const mx = (pts[i].x + pts[i + 1].x) / 2;
        const my = (pts[i].y + pts[i + 1].y) / 2;
        d += ` Q ${pts[i].x} ${pts[i].y} ${mx} ${my}`;
      }
      d += ` L ${last.x} ${last.y}`;
      strap.current?.setAttribute('d', d);
      strapText.current?.setAttribute('d', d);
      svg.current?.setAttribute('viewBox', `0 0 ${w} ${h}`);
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

  const strapWord = 'ABUZAID      ';

  return (
    <div ref={box} className="pointer-events-none absolute inset-0 [perspective:1200px]">
      <svg ref={svg} direction="ltr" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
        <defs>
          <linearGradient id="strap-shade" x1="0" x2="1">
            <stop offset="0" stopColor="#0c090a" />
            <stop offset="0.5" stopColor="#231c1e" />
            <stop offset="1" stopColor="#0c090a" />
          </linearGradient>
        </defs>
        <path ref={strap} fill="none" stroke="url(#strap-shade)" strokeWidth="22" strokeLinecap="butt" />
        <path ref={strapText} id="strap-path" fill="none" stroke="none" />
        <text className="fill-gold/70 text-[9px] font-medium tracking-[0.3em]" dy="3">
          <textPath href="#strap-path" startOffset="4%">
            {strapWord.repeat(14)}
          </textPath>
        </text>
      </svg>

      <div
        ref={card}
        data-cursor={getText(copy.drag, language)}
        className="pointer-events-auto absolute left-0 top-0 w-[clamp(190px,22vw,270px)] origin-top cursor-grab touch-none select-none will-change-transform data-[dragging=true]:cursor-grabbing [transform-style:preserve-3d]"
        style={{ transform: 'translate3d(-999px,-999px,0)' }}
      >
        {/* Metal clip */}
        <div className="relative mx-auto h-7 w-9" aria-hidden="true">
          <div className="absolute inset-x-[10px] top-0 h-4 rounded-t-[6px] border-[3px] border-b-0 border-[#b9b3ae]" />
          <div className="absolute inset-x-0 bottom-0 h-3.5 rounded-[3px] bg-gradient-to-b from-[#d8d2cc] to-[#8d8682] shadow-[0_2px_4px_rgba(0,0,0,0.5)]" />
        </div>

        <div className="relative -mt-1 overflow-hidden rounded-[16px] bg-paper p-3 text-char shadow-[0_40px_80px_-20px_rgba(0,0,0,0.75),0_0_0_1px_rgba(0,0,0,0.06)]">
          <div className="mx-auto mb-2.5 h-2 w-12 rounded-full bg-stone shadow-[inset_0_1px_2px_rgba(0,0,0,0.25)]" aria-hidden="true" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[10px] bg-wine">
            <Image
              src="/profile.jpg"
              alt={getText(common.name, language)}
              fill
              priority
              draggable={false}
              sizes="270px"
              className="object-cover object-[center_16%] [filter:saturate(0.9)_contrast(1.04)]"
            />
          </div>
          <div className="flex items-end justify-between gap-3 px-1 pt-3">
            <div className="min-w-0">
              <p className="text-[14px] font-semibold leading-tight sm:text-[15px]">{getText(common.name, language)}</p>
              <p className="mt-0.5 text-[12px] leading-snug text-char-2">{getText(copy.role, language)}</p>
              <p className="text-[12px] leading-snug text-char-2">{getText(copy.org, language)}</p>
            </div>
            <span className="shrink-0 rounded-full bg-crimson px-2.5 py-1 text-[10px] font-semibold text-paper">{getText(copy.id, language)}</span>
          </div>
          <div className="mt-3 flex items-center justify-between border-t border-rule-dark px-1 pt-2.5 text-[10px] text-char-2" dir="ltr">
            <span>AMM / 2026</span>
            <span className="flex h-3 items-end gap-[2px]" aria-hidden="true">
              {[3, 1, 2, 1, 3, 2, 1, 1, 3, 1, 2, 3, 1, 2, 1, 3].map((b, i) => (
                <span key={i} className="block h-full bg-char" style={{ width: b }} />
              ))}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
