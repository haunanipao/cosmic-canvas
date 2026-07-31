import type { SpaceConfig, NebulaConfig, ShooterConfig, StarPaletteKey, NebulaePresetKey } from "./types";

// ─── CSS keyframes ────────────────────────────────────────────────────────────

export const SPACE_KEYFRAMES = `
  @keyframes twinkle {
    0%, 100% { opacity: var(--star-op); }
    45% { opacity: calc(var(--star-op) * 0.08); }
    55% { opacity: calc(var(--star-op) * 0.08); }
  }
  @keyframes nebula-drift {
    0%   { transform: translate(-50%,-50%) rotate(var(--nb-rot)) scale(1); }
    25%  { transform: translate(calc(-50% + 14px), calc(-50% - 9px)) rotate(calc(var(--nb-rot) + 1.8deg)) scale(1.06); }
    75%  { transform: translate(calc(-50% - 11px), calc(-50% + 7px)) rotate(calc(var(--nb-rot) - 1.2deg)) scale(0.95); }
    100% { transform: translate(-50%,-50%) rotate(var(--nb-rot)) scale(1); }
  }
  @keyframes nebula-breathe {
    0%, 100% { opacity: var(--nb-op); }
    50%       { opacity: calc(var(--nb-op) + 0.1); }
  }
  @keyframes shoot {
    0%   { transform: translateX(-280px) translateY(0); opacity: 0; }
    4%   { opacity: 1; }
    18%  { opacity: 0; }
    100% { transform: translateX(130vw) translateY(0); opacity: 0; }
  }
  @keyframes flare-pulse {
    0%, 100% { opacity: 0.72; transform: translate(-50%,-50%) scale(1); }
    50%       { opacity: 1;    transform: translate(-50%,-50%) scale(1.22); }
  }
  @keyframes milky-breathe {
    0%, 100% { opacity: var(--mw-op-min); }
    50%       { opacity: var(--mw-op-max); }
  }
  @keyframes horizon-pulse {
    0%, 100% { opacity: 0.28; }
    50%       { opacity: 0.44; }
  }
  @keyframes dust-rise {
    0%   { transform: translateY(0) translateX(0); opacity: 0; }
    10%  { opacity: var(--dust-op); }
    90%  { opacity: var(--dust-op); }
    100% { transform: translateY(-120px) translateX(var(--dust-dx)); opacity: 0; }
  }
`;

// ─── Star color palettes ──────────────────────────────────────────────────────

export const STAR_PALETTES: Record<StarPaletteKey, string[]> = {
  mixed: ["#ffffff", "#ffffff", "#ffffff", "#c6ddff", "#ffddb8", "#ffbde6", "#b8f2ff"],
  cool:  ["#ffffff", "#c6ddff", "#b8f2ff", "#a8d8ff", "#d8eeff", "#e8f4ff"],
  warm:  ["#ffffff", "#ffddb8", "#ffccaa", "#ffeedd", "#ffe0b0", "#fff0cc"],
  mono:  ["#ffffff", "#eeeeee", "#dddddd", "#f5f5f5"],
};

export const BRIGHT_STAR_PALETTES: Record<StarPaletteKey, string[]> = {
  mixed: ["#c6ddff", "#ffddb8", "#ffffff"],
  cool:  ["#c6ddff", "#b8f2ff", "#d8eeff"],
  warm:  ["#ffddb8", "#ffccaa", "#ffe8cc"],
  mono:  ["#ffffff", "#f0f0f0"],
};

// kept for backwards-compat (used as default when config doesn't specify)
export const TINY_STAR_COLORS   = STAR_PALETTES.mixed;
export const BRIGHT_STAR_COLORS = BRIGHT_STAR_PALETTES.mixed;

// ─── Nebula presets ───────────────────────────────────────────────────────────

// Structure (positions, sizes, timings) is shared. Only `col` changes per preset.
const BASE: Omit<NebulaConfig, "col">[] = [
  { cx: 27, cy: 36, rw: 42, rh: 58, rot: -13, blur: 72,  op: 0.56, dur: 38, del: 0  },
  { cx: 63, cy: 22, rw: 46, rh: 36, rot:  9,  blur: 82,  op: 0.52, dur: 44, del: 6  },
  { cx: 74, cy: 67, rw: 38, rh: 30, rot:  6,  blur: 74,  op: 0.46, dur: 36, del: 4  },
  { cx: 48, cy: 50, rw: 60, rh: 45, rot: -6,  blur: 95,  op: 0.38, dur: 52, del: 14 },
  { cx: 17, cy: 70, rw: 28, rh: 20, rot: 20,  blur: 58,  op: 0.40, dur: 31, del: 20 },
  { cx: 82, cy: 34, rw: 34, rh: 26, rot: -9,  blur: 66,  op: 0.40, dur: 47, del: 9  },
  { cx: 38, cy: 80, rw: 27, rh: 20, rot: 13,  blur: 68,  op: 0.36, dur: 41, del: 17 },
  { cx:  8, cy: 18, rw: 22, rh: 18, rot: -4,  blur: 55,  op: 0.34, dur: 29, del: 11 },
];

function buildNebulae(cols: string[]): NebulaConfig[] {
  return BASE.map((b, i) => ({ ...b, col: cols[i] }));
}

export const NEBULA_PRESETS: Record<NebulaePresetKey, NebulaConfig[]> = {
  cosmic: buildNebulae([
    "rgba(185,22,155,0.68)",
    "rgba(22,68,218,0.62)",
    "rgba(205,52,16,0.52)",
    "rgba(82,18,175,0.32)",
    "rgba(12,148,205,0.46)",
    "rgba(228,76,158,0.42)",
    "rgba(215,128,18,0.36)",
    "rgba(18,180,160,0.36)",
  ]),
  inferno: buildNebulae([
    "rgba(220,35,10,0.68)",
    "rgba(240,110,10,0.62)",
    "rgba(200,160,5,0.52)",
    "rgba(180,30,5,0.32)",
    "rgba(235,80,15,0.46)",
    "rgba(220,180,10,0.42)",
    "rgba(240,60,20,0.36)",
    "rgba(200,120,5,0.36)",
  ]),
  glacial: buildNebulae([
    "rgba(20,80,230,0.68)",
    "rgba(15,180,220,0.62)",
    "rgba(60,130,240,0.52)",
    "rgba(10,50,180,0.32)",
    "rgba(10,210,200,0.46)",
    "rgba(80,160,255,0.42)",
    "rgba(20,100,220,0.36)",
    "rgba(10,190,210,0.36)",
  ]),
  aurora: buildNebulae([
    "rgba(20,200,80,0.65)",
    "rgba(120,20,220,0.60)",
    "rgba(10,180,130,0.50)",
    "rgba(80,10,180,0.30)",
    "rgba(15,230,100,0.44)",
    "rgba(200,20,180,0.42)",
    "rgba(10,160,90,0.36)",
    "rgba(100,10,210,0.36)",
  ]),
  dream: buildNebulae([
    "rgba(230,80,180,0.65)",
    "rgba(160,80,230,0.60)",
    "rgba(240,120,200,0.50)",
    "rgba(180,60,220,0.30)",
    "rgba(220,150,240,0.44)",
    "rgba(200,80,160,0.42)",
    "rgba(200,100,230,0.36)",
    "rgba(240,180,220,0.36)",
  ]),
};

export const DEFAULT_NEBULAE = NEBULA_PRESETS.cosmic;

// ─── Shooter generator ────────────────────────────────────────────────────────

export function generateShooters(count: number): ShooterConfig[] {
  if (count === 0) return [];
  // Simple deterministic spread — no random needed for even distribution
  const interval = 55 / Math.max(count, 1);
  return Array.from({ length: count }, (_, i) => ({
    top: 5 + (i * 73) % 72,       // spread vertically with coprime stride
    dur: 7 + (i * 3.1) % 8,
    del: i * interval,
  }));
}

export const DEFAULT_SHOOTERS = generateShooters(6);

// ─── Default full config ──────────────────────────────────────────────────────

export const DEFAULT_SPACE_CONFIG: SpaceConfig = {
  tinyStars:       { count: 320, seed: 12345 },
  mediumStars:     { count: 80,  seed: 67890 },
  brightStars:     { count: 14,  seed: 99999 },
  dustMotes:       { count: 55,  seed: 44444 },
  tinyStarColors:   STAR_PALETTES.mixed,
  brightStarColors: BRIGHT_STAR_PALETTES.mixed,
  nebulae:  DEFAULT_NEBULAE,
  shooters: DEFAULT_SHOOTERS,
  milkyWay: {
    enabled:    true,
    rotation:   -28,
    opacityMin: 0.16,
    opacityMax: 0.27,
    duration:   28,
    hue:        260,
    bandWidth:  1.0,
    density:    3,
  },
  horizonGlow: {
    enabled:  true,
    color:    "rgba(205,58,28,0.38)",
    duration: 20,
  },
  baseGradient:
    "radial-gradient(ellipse at 22% 42%, #0e0028 0%, #06001c 35%, #020016 65%, #000008 100%)",
};
