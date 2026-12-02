import type { CSSProperties, ReactNode } from "react";

/**
 * Soft, decorative line drawings (quantum computers and a few cute friends) that fill the empty margins
 * of the home and join screens. Purely visual: hidden from screen readers and never catches clicks.
 */

const P = "#6b3abf"; // purple
const B = "#1c85b5"; // blue
const G = "#2f8a62"; // green
const R = "#d4688a"; // rose
const Y = "#c98a1b"; // amber

type IconProps = { c: string };

const common = { fill: "none", strokeWidth: 2.2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

/** A "chandelier" quantum computer: tiers that narrow towards the chip at the bottom. */
function Chandelier({ c }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" stroke={c} {...common}>
      <line x1="32" y1="3" x2="32" y2="10" />
      <rect x="18" y="10" width="28" height="5" rx="2.5" fill={c} fillOpacity="0.16" />
      <line x1="24" y1="15" x2="24" y2="24" /><line x1="40" y1="15" x2="40" y2="24" />
      <rect x="14" y="24" width="36" height="5" rx="2.5" fill={c} fillOpacity="0.16" />
      <line x1="22" y1="29" x2="22" y2="38" /><line x1="32" y1="29" x2="32" y2="38" /><line x1="42" y1="29" x2="42" y2="38" />
      <rect x="10" y="38" width="44" height="5" rx="2.5" fill={c} fillOpacity="0.16" />
      <line x1="26" y1="43" x2="26" y2="52" /><line x1="38" y1="43" x2="38" y2="52" />
      <rect x="22" y="52" width="20" height="7" rx="2" fill={c} fillOpacity="0.28" />
      <circle cx="32" cy="55.5" r="1.4" fill={c} />
    </svg>
  );
}

function Atom({ c }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" stroke={c} {...common}>
      <ellipse cx="32" cy="32" rx="26" ry="10" />
      <ellipse cx="32" cy="32" rx="26" ry="10" transform="rotate(60 32 32)" />
      <ellipse cx="32" cy="32" rx="26" ry="10" transform="rotate(120 32 32)" />
      <circle cx="32" cy="32" r="4.5" fill={c} fillOpacity="0.4" />
      <circle cx="56" cy="30" r="2" fill={c} />
    </svg>
  );
}

function BlochIconArt({ c }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" stroke={c} {...common}>
      <circle cx="32" cy="32" r="24" fill={c} fillOpacity="0.1" />
      <ellipse cx="32" cy="32" rx="24" ry="8" />
      <line x1="32" y1="32" x2="46" y2="14" />
      <path d="M41 14.5 L46 14 L45 19" />
      <line x1="32" y1="4" x2="32" y2="60" strokeDasharray="2 4" />
      <circle cx="32" cy="32" r="2" fill={c} />
    </svg>
  );
}

/** Schrödinger's cat peeking out of the box. */
function CatBox({ c }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" stroke={c} {...common}>
      <path d="M14 34 L50 34 L50 56 L14 56 Z" fill={c} fillOpacity="0.14" />
      <path d="M12 34 L52 34" strokeWidth="3" />
      <path d="M20 34 L20 22 L26 27 L38 27 L44 22 L44 34" fill={c} fillOpacity="0.1" />
      <circle cx="27.5" cy="31" r="1.3" fill={c} /><circle cx="36.5" cy="31" r="1.3" fill={c} />
      <path d="M30 33 L32 34.2 L34 33" />
      <text x="32" y="51" textAnchor="middle" fontSize="13" fontWeight="800" fill={c} stroke="none">?</text>
    </svg>
  );
}

function Flask({ c }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" stroke={c} {...common}>
      <path d="M25 6 H39" />
      <path d="M28 6 V24 L10 54 A4 4 0 0 0 13.5 60 H50.5 A4 4 0 0 0 54 54 L36 24 V6" />
      <path d="M17 44 H47" />
      <path d="M15.5 47 L12.5 52 A2 2 0 0 0 14.2 55 H49.8 A2 2 0 0 0 51.5 52 L48.5 47 Z" fill={c} fillOpacity="0.22" stroke="none" />
      <circle cx="30" cy="36" r="2" /><circle cx="37" cy="30" r="1.6" /><circle cx="35" cy="40" r="1.2" />
    </svg>
  );
}

function Chip({ c }: IconProps) {
  const pins = [18, 26, 34, 42, 50];
  return (
    <svg viewBox="0 0 64 64" stroke={c} {...common}>
      {pins.map((p) => (
        <g key={p}>
          <line x1={p} y1="6" x2={p} y2="14" /><line x1={p} y1="50" x2={p} y2="58" />
          <line x1="6" y1={p} x2="14" y2={p} /><line x1="50" y1={p} x2="58" y2={p} />
        </g>
      ))}
      <rect x="14" y="14" width="36" height="36" rx="5" fill={c} fillOpacity="0.14" />
      <circle cx="32" cy="32" r="8" />
      <text x="32" y="36" textAnchor="middle" fontSize="11" fontWeight="800" fill={c} stroke="none">ψ</text>
    </svg>
  );
}

function Planet({ c }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" stroke={c} {...common}>
      <circle cx="32" cy="32" r="14" fill={c} fillOpacity="0.16" />
      <path d="M8 40 C 4 30, 24 20, 46 22 C 60 24, 62 32, 50 38 C 36 46, 14 48, 8 40 Z" fill="none" />
      <circle cx="12" cy="14" r="1.6" fill={c} /><circle cx="54" cy="54" r="1.4" fill={c} />
    </svg>
  );
}

function Bulb({ c }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" stroke={c} {...common}>
      <path d="M32 6 A18 18 0 0 0 20 36 C 23 39, 24 42, 24 46 H40 C 40 42, 41 39, 44 36 A18 18 0 0 0 32 6 Z" fill={c} fillOpacity="0.14" />
      <line x1="25" y1="52" x2="39" y2="52" /><line x1="28" y1="58" x2="36" y2="58" />
      <path d="M28 30 L32 24 L36 30" />
      <line x1="6" y1="22" x2="11" y2="24" /><line x1="58" y1="22" x2="53" y2="24" /><line x1="32" y1="0.5" x2="32" y2="3" />
    </svg>
  );
}

function Sparkle({ c }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" stroke={c} {...common}>
      <path d="M32 6 C 33 22, 42 31, 58 32 C 42 33, 33 42, 32 58 C 31 42, 22 33, 6 32 C 22 31, 31 22, 32 6 Z" fill={c} fillOpacity="0.2" />
    </svg>
  );
}

function Wave({ c }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" stroke={c} {...common}>
      <path d="M4 32 C 12 8, 20 8, 28 32 S 44 56, 52 32 S 60 18, 62 24" />
      <circle cx="28" cy="32" r="2.2" fill={c} />
    </svg>
  );
}

const ICONS: Record<string, (p: IconProps) => ReactNode> = {
  chandelier: Chandelier, atom: Atom, bloch: BlochIconArt, cat: CatBox, flask: Flask,
  chip: Chip, planet: Planet, bulb: Bulb, sparkle: Sparkle, wave: Wave,
};

interface Item {
  icon: keyof typeof ICONS;
  color: string;
  size: number;
  rot?: number;
  /** Position as CSS offsets. `s` is the start side, `e` the end side, so it mirrors in right-to-left languages. */
  top?: string;
  bottom?: string;
  s?: string;
  e?: string;
  /** Show on small screens too. Everything else is hidden below 1024px so phones stay uncluttered. */
  small?: boolean;
  delay?: number;
}

const HOME: Item[] = [
  { icon: "chandelier", color: P, size: 150, rot: -6, top: "6%", s: "4%" },
  { icon: "atom", color: B, size: 96, rot: 12, top: "34%", s: "17%" },
  { icon: "sparkle", color: Y, size: 36, top: "58%", s: "6%", delay: 1.2 },
  { icon: "cat", color: R, size: 110, rot: -4, bottom: "7%", s: "12%", small: true },
  { icon: "bloch", color: B, size: 120, rot: 8, top: "8%", e: "5%" },
  { icon: "flask", color: G, size: 92, rot: -10, top: "40%", e: "16%", delay: 0.6 },
  { icon: "sparkle", color: P, size: 30, top: "24%", e: "21%", delay: 2 },
  { icon: "chip", color: P, size: 104, rot: 6, bottom: "9%", e: "8%", small: true },
  { icon: "planet", color: Y, size: 80, rot: -14, bottom: "6%", s: "46%", delay: 1.6 },
  { icon: "bulb", color: G, size: 70, rot: 8, bottom: "34%", e: "3%", delay: 0.9 },
  { icon: "wave", color: R, size: 84, rot: 0, bottom: "22%", s: "26%", delay: 0.3 },
];

const LOGIN: Item[] = [
  { icon: "chandelier", color: P, size: 170, rot: -6, top: "14%", s: "7%" },
  { icon: "atom", color: B, size: 104, rot: 12, bottom: "12%", s: "20%" },
  { icon: "sparkle", color: Y, size: 38, top: "58%", s: "8%", delay: 1.1 },
  { icon: "cat", color: R, size: 120, rot: -4, bottom: "6%", s: "5%", small: true },
  { icon: "bloch", color: B, size: 130, rot: 8, top: "12%", e: "8%" },
  { icon: "flask", color: G, size: 98, rot: -10, top: "52%", e: "19%", delay: 0.6 },
  { icon: "chip", color: P, size: 110, rot: 6, bottom: "8%", e: "6%", small: true },
  { icon: "planet", color: Y, size: 84, rot: -14, top: "30%", e: "22%", delay: 1.5 },
  { icon: "bulb", color: G, size: 74, rot: 8, top: "30%", s: "24%", delay: 0.8 },
  { icon: "sparkle", color: P, size: 30, bottom: "30%", e: "4%", delay: 2 },
  { icon: "wave", color: R, size: 90, top: "74%", s: "27%", delay: 0.3 },
];

export default function Doodles({ variant }: { variant: "home" | "login" }) {
  const items = variant === "home" ? HOME : LOGIN;
  return (
    <div className="doodles absolute inset-0 overflow-hidden pointer-events-none select-none" aria-hidden="true">
      {items.map((it, i) => {
        const Icon = ICONS[it.icon];
        const style: CSSProperties = {
          width: it.size,
          height: it.size,
          top: it.top,
          bottom: it.bottom,
          insetInlineStart: it.s,
          insetInlineEnd: it.e,
          ["--rot" as string]: `${it.rot ?? 0}deg`,
          ["--delay" as string]: `${it.delay ?? 0}s`,
        };
        return (
          <div key={i} className={`doodle ${it.small ? "" : "hidden lg:block"}`} style={style}>
            <Icon c={it.color} />
          </div>
        );
      })}
    </div>
  );
}
