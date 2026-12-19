/**
 * The cut-paper kit. Four stocks (velvet, dark, gold, ivory), torn edges, punched tape,
 * a gold sun, halftone clouds and postage stamps. Edges are static clip-paths from
 * src/app/paper-edges.css, so nothing here measures or runs at scroll time.
 */
import type { ComponentProps, CSSProperties, ReactNode } from 'react';

export type Stock = 'ivory' | 'velvet' | 'gold' | 'dark';
export type Tear = 'sheet-a' | 'sheet-b' | 'card-a' | 'card-b' | 'card-c' | 'strip-a' | 'strip-b' | 'chip-a' | 'chip-b';

/** Class that sets the text tokens for a stock. */
export const inkOn = (s: Stock) => (s === 'dark' ? 'on-velvet' : `on-${s}`);

export const hash = (n: number) => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};

function Sheet({ stock, tear, lift }: { stock: Stock; tear: Tear; lift: 0 | 1 | 2 }) {
  return (
    <span aria-hidden="true" className={`paper-bg tear-${tear} lift-${lift}`}>
      <i />
      <i className={`stock-${stock}`} />
    </span>
  );
}

/** A torn sheet. Everything inside is printed in the ink that suits its stock. */
export function Paper({
  stock = 'ivory',
  tear = 'card-a',
  lift = 1,
  className = '',
  style,
  children,
}: {
  stock?: Stock;
  tear?: Tear;
  lift?: 0 | 1 | 2;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}) {
  return (
    <div className={`paper ${inkOn(stock)} ${className}`} style={style}>
      <Sheet stock={stock} tear={tear} lift={lift} />
      {children}
    </div>
  );
}

/** Background of a section that is torn along its top and laid over the previous one. Parent needs `ripped`. */
export function Ripped({ stock, edge = 'a' }: { stock: Stock; edge?: 'a' | 'b' }) {
  return (
    <span aria-hidden="true" className={`ripped-bg tear-top-${edge}`}>
      <i />
      <i className={`stock-${stock}`} />
    </span>
  );
}

/** The last torn edge of the page: hangs over the footer that is revealed beneath it. */
export function TornEnd() {
  return (
    <span aria-hidden="true" className="tear-top-b pointer-events-none absolute inset-x-0 top-full z-20 -mt-px block h-[30px] -scale-y-100 [filter:drop-shadow(0_-9px_9px_rgba(15,5,8,0.5))]">
      <span className="torn absolute inset-0 bottom-[3px] block bg-fibre" />
      <span className="stock-velvet absolute inset-0 -bottom-[2px] block" style={{ clipPath: 'var(--tear-in)' }} />
    </span>
  );
}

type Cut = { stock?: Stock; small?: boolean; className?: string; children: ReactNode };
const cutClass = (stock: Stock, small?: boolean, className = '') => `paper cut-btn ${small ? 'sm' : ''} ${inkOn(stock)} ${className}`;

export function CutButton({ stock = 'gold', small, className, children, ...rest }: Cut & ComponentProps<'button'>) {
  return (
    <button {...rest} className={cutClass(stock, small, className)}>
      <Sheet stock={stock} tear="chip-a" lift={1} />
      {children}
    </button>
  );
}

export function CutLink({ stock = 'gold', small, className, children, ...rest }: Cut & ComponentProps<'a'>) {
  return (
    <a {...rest} className={cutClass(stock, small, className)}>
      <Sheet stock={stock} tear="chip-b" lift={1} />
      {children}
    </a>
  );
}

/** Punched paper tape: bits where the reels would have ribbon. Sits at any width; `hole` is what shows through. */
export function Tape({ id, stock = 'gold', hole = '#341d23', className = '', style }: { id: string; stock?: Stock; hole?: string; className?: string; style?: CSSProperties }) {
  const cols = 24;
  const seed = id.length * 3 + id.charCodeAt(0);
  return (
    <span aria-hidden="true" className={`stock-${stock} block h-[44px] shadow-[0_6px_10px_rgba(15,5,8,0.4)] ${className}`} style={style}>
      <svg width="100%" height="100%" className="block">
        <defs>
          <pattern id={`tape-${id}`} width={cols * 12} height="44" patternUnits="userSpaceOnUse" fill={hole}>
            {Array.from({ length: cols }, (_, i) =>
              [7, 15, 22, 29, 37].map((y, r) =>
                r === 2 ? <circle key={`${i}-${r}`} cx={i * 12 + 6} cy={y} r={1.3} /> : hash(i * 6.7 + r * 3.1 + seed) > 0.48 ? <circle key={`${i}-${r}`} cx={i * 12 + 6} cy={y} r={2.9} /> : null,
              ),
            )}
          </pattern>
        </defs>
        <rect width="100%" height="44" fill={`url(#tape-${id})`} />
      </svg>
    </span>
  );
}

/** The gold paper sun with its ring of ticks. Fills a square parent. */
export function Sun({ className = '', turn = true, ring = 'var(--leaf)' }: { className?: string; turn?: boolean; ring?: string }) {
  return (
    <span aria-hidden="true" className={`block aspect-square ${className}`}>
      <span className="relative block h-full w-full">
        <svg viewBox="-100 -100 200 200" className="absolute inset-0 h-full w-full" style={turn ? { animation: 'sun-turn 180s linear infinite' } : undefined}>
          <g stroke={ring} fill="none" opacity="0.75">
            <circle r="84" strokeWidth="0.5" />
            {Array.from({ length: 48 }, (_, i) => (
              <line key={i} y1={-87} y2={i % 4 ? -91 : -97} strokeWidth="0.8" transform={`rotate(${i * 7.5})`} />
            ))}
          </g>
        </svg>
        <span className="stock-gold absolute inset-[11%] rounded-full shadow-[0_10px_30px_rgba(15,5,8,0.35)]" />
      </span>
    </span>
  );
}

const BLOBS = [[70, 112, 46], [130, 80, 58], [205, 62, 68], [285, 84, 56], [345, 112, 44], [210, 112, 60]];

/** A cloud cut from a halftone print. `id` must be unique on the page. */
export function Cloud({ id, className = '', style }: { id: string; className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 420 190" aria-hidden="true" className={`overflow-visible ${className}`} style={{ filter: 'drop-shadow(0 8px 8px rgba(15,5,8,.4))', ...style }}>
      <defs>
        <pattern id={`${id}-d`} width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
          <circle cx="4.5" cy="4.5" r="3" fill="#1d1114" />
        </pattern>
        <linearGradient id={`${id}-v`} x2="0" y2="1">
          <stop offset=".25" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#fff" stopOpacity="0.95" />
        </linearGradient>
        <clipPath id={`${id}-c`}>
          {BLOBS.map(([a, b, r], i) => (
            <circle key={i} cx={a} cy={b} r={r} />
          ))}
          <rect x="60" y="100" width="300" height="56" rx="28" />
        </clipPath>
        <mask id={`${id}-m`}>
          <rect width="420" height="190" fill={`url(#${id}-v)`} />
        </mask>
      </defs>
      <g fill="#FBF7EF">
        {BLOBS.map(([a, b, r], i) => (
          <circle key={i} cx={a} cy={b} r={r + 6} />
        ))}
        <rect x="54" y="94" width="312" height="68" rx="34" />
      </g>
      <g clipPath={`url(#${id}-c)`}>
        <rect width="420" height="190" fill="#cfc6bd" />
        {BLOBS.map(([a, b, r], i) => (
          <circle key={i} cx={a - 8} cy={b - 10} r={r * 0.82} fill="#e6dfd6" opacity="0.75" />
        ))}
        <rect width="420" height="190" fill={`url(#${id}-d)`} mask={`url(#${id}-m)`} opacity="0.75" />
      </g>
    </svg>
  );
}

/** A postage stamp. */
export function Stamp({ stock = 'velvet', className = '', style, children }: { stock?: Stock; className?: string; style?: CSSProperties; children: ReactNode }) {
  return (
    <span className={`block ${className}`} style={{ filter: 'drop-shadow(0 5px 5px rgba(15,5,8,.4))', ...style }}>
      <span className="stamp block h-full">
        <span className={`stock-${stock} ${inkOn(stock)} flex h-full flex-col items-center justify-center`}>{children}</span>
      </span>
    </span>
  );
}

/** A bit of gold paper tape holding something to the page. */
export function Tack({ className = '', style }: { className?: string; style?: CSSProperties }) {
  return <span aria-hidden="true" className={`stock-gold torn tear-chip-b absolute block h-[26px] w-[92px] opacity-95 ${className}`} style={style} />;
}
