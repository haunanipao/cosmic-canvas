export interface NebulaConfig {
  /** Centre X position as a percentage of viewport width */
  cx: number;
  /** Centre Y position as a percentage of viewport height */
  cy: number;
  /** Width as a percentage of viewport width */
  rw: number;
  /** Height as a percentage of viewport height */
  rh: number;
  /** Rotation in degrees */
  rot: number;
  /** CSS color value for the radial gradient centre (supports rgba) */
  col: string;
  /** Blur radius in pixels */
  blur: number;
  /** Base opacity (0–1) */
  op: number;
  /** Drift animation duration in seconds */
  dur: number;
  /** Animation delay in seconds */
  del: number;
}

export interface ShooterConfig {
  /** Top position as a percentage of viewport height */
  top: number;
  /** Animation duration in seconds */
  dur: number;
  /** Animation delay in seconds */
  del: number;
}

export interface StarLayerConfig {
  count: number;
  seed: number;
}

export interface BrightStarLayerConfig {
  count: number;
  seed: number;
}

export interface DustLayerConfig {
  count: number;
  seed: number;
}

export interface MilkyWayConfig {
  enabled: boolean;
  /** Rotation in degrees (negative = upper-left to lower-right) */
  rotation: number;
  opacityMin: number;
  opacityMax: number;
  /** Breathe animation duration in seconds */
  duration: number;
  /** Colour tint hue (0–360) for the band */
  hue?: number;
  /** Band thickness multiplier (0.3–2.5) */
  bandWidth?: number;
  /** Number of sub-layers / star cluster density (1–5) */
  density?: number;
}

export interface HorizonGlowConfig {
  enabled: boolean;
  /** CSS rgba color for the radial bloom */
  color: string;
  /** Pulse animation duration in seconds */
  duration: number;
}

export interface SpaceConfig {
  tinyStars: StarLayerConfig;
  mediumStars: StarLayerConfig;
  brightStars: BrightStarLayerConfig;
  dustMotes: DustLayerConfig;
  nebulae: NebulaConfig[];
  shooters: ShooterConfig[];
  milkyWay: MilkyWayConfig;
  horizonGlow: HorizonGlowConfig;
  /** Optional override for the void base gradient */
  baseGradient?: string;
  /** Color palette for tiny + medium stars. Falls back to built-in mixed palette. */
  tinyStarColors?: string[];
  /** Color palette for bright cross-flare stars. Falls back to built-in palette. */
  brightStarColors?: string[];
}

// ─── Named palette keys ───────────────────────────────────────────────────────

export type StarPaletteKey   = "mixed" | "cool" | "warm" | "mono";
export type NebulaePresetKey = "cosmic" | "inferno" | "glacial" | "aurora" | "dream";

// ─── Internal generated types (produced by the hook) ─────────────────────────

export interface TinyStar {
  x: number;
  y: number;
  sz: number;
  op: number;
  dur: number;
  del: number;
  col: string;
}

export interface BrightStar {
  x: number;
  y: number;
  sz: number;
  dur: number;
  del: number;
  col: string;
}

export interface DustMote {
  x: number;
  y: number;
  op: number;
  dur: number;
  del: number;
  dx: number;
}
