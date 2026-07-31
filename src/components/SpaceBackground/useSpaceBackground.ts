import { useMemo } from "react";
import type { SpaceConfig, TinyStar, BrightStar, DustMote } from "./types";
import { DEFAULT_SPACE_CONFIG, TINY_STAR_COLORS, BRIGHT_STAR_COLORS } from "./config";

// ─── LCG pseudo-random number generator (deterministic, seed-based) ───────────

function makePRNG(seed: number) {
  let s = seed >>> 0;
  return (): number => {
    s = (Math.imul(1664525, s) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

// ─── Hook return type ─────────────────────────────────────────────────────────

export interface SpaceElements {
  tinyStars: TinyStar[];
  mediumStars: TinyStar[];
  brightStars: BrightStar[];
  dustMotes: DustMote[];
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

/**
 * Generates all procedural space elements from the provided config.
 * Results are memoised — the same config values produce the same output
 * without recalculation on unrelated re-renders.
 */
export function useSpaceBackground(config: SpaceConfig = DEFAULT_SPACE_CONFIG): SpaceElements {
  const tinyColors   = config.tinyStarColors   ?? TINY_STAR_COLORS;
  const brightColors = config.brightStarColors ?? BRIGHT_STAR_COLORS;

  const tinyStars = useMemo<TinyStar[]>(() => {
    const r = makePRNG(config.tinyStars.seed);
    return Array.from({ length: config.tinyStars.count }, () => ({
      x:   r() * 100,
      y:   r() * 100,
      sz:  r() * 1.7 + 0.3,
      op:  r() * 0.55 + 0.22,
      dur: r() * 5   + 1.5,
      del: r() * 11,
      col: tinyColors[Math.floor(r() * tinyColors.length)],
    }));
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [config.tinyStars.count, config.tinyStars.seed, tinyColors]);

  const mediumStars = useMemo<TinyStar[]>(() => {
    const r = makePRNG(config.mediumStars.seed);
    return Array.from({ length: config.mediumStars.count }, () => ({
      x:   r() * 100,
      y:   r() * 100,
      sz:  r() * 1.7 + 0.3,
      op:  r() * 0.55 + 0.22,
      dur: r() * 5   + 1.5,
      del: r() * 11,
      col: tinyColors[Math.floor(r() * tinyColors.length)],
    }));
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [config.mediumStars.count, config.mediumStars.seed, tinyColors]);

  const brightStars = useMemo<BrightStar[]>(() => {
    const r = makePRNG(config.brightStars.seed);
    return Array.from({ length: config.brightStars.count }, () => ({
      x:   r() * 94 + 3,
      y:   r() * 94 + 3,
      sz:  r() * 3.5 + 2,
      dur: r() * 4   + 2,
      del: r() * 6,
      col: brightColors[Math.floor(r() * brightColors.length)],
    }));
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [config.brightStars.count, config.brightStars.seed, brightColors]);

  const dustMotes = useMemo<DustMote[]>(() => {
    const r = makePRNG(config.dustMotes.seed);
    return Array.from({ length: config.dustMotes.count }, () => ({
      x:   r() * 100,
      y:   r() * 100,
      op:  r() * 0.25 + 0.08,
      dur: r() * 12   + 8,
      del: r() * 20,
      dx:  (r() - 0.5) * 40,
    }));
  }, [config.dustMotes.count, config.dustMotes.seed]);

  return { tinyStars, mediumStars, brightStars, dustMotes };
}
