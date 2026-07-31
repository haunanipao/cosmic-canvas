import type { BrightStar, SpaceConfig } from "./types";
import { DEFAULT_SPACE_CONFIG, SPACE_KEYFRAMES } from "./config";
import { useSpaceBackground } from "./useSpaceBackground";

// ─── Cross-flare bright star ──────────────────────────────────────────────────

function StarFlare({ x, y, sz, dur, del, col }: BrightStar) {
  const spikeLen = sz * 24;
  const spikeW   = Math.max(sz * 0.18, 0.7);
  const blurAmt  = sz * 0.28;

  return (
    <div
      style={{
        position: "absolute",
        left:     `${x}%`,
        top:      `${y}%`,
        width:    `${sz}px`,
        height:   `${sz}px`,
        animation: `flare-pulse ${dur}s ease-in-out infinite ${del}s`,
      }}
    >
      <div
        style={{
          position:     "absolute",
          inset:        0,
          borderRadius: "50%",
          background:   col,
          boxShadow:    `0 0 ${sz * 3}px ${sz * 1.5}px ${col}cc, 0 0 ${sz * 7}px ${sz * 3}px ${col}44`,
        }}
      />
      <div
        style={{
          position:   "absolute",
          top: "50%", left: "50%",
          transform:  "translate(-50%,-50%)",
          width:      `${spikeLen}px`,
          height:     `${spikeW}px`,
          background: `linear-gradient(to right, transparent, ${col}66 28%, ${col} 50%, ${col}66 72%, transparent)`,
          filter:     `blur(${blurAmt}px)`,
        }}
      />
      <div
        style={{
          position:   "absolute",
          top: "50%", left: "50%",
          transform:  "translate(-50%,-50%)",
          width:      `${spikeW}px`,
          height:     `${spikeLen}px`,
          background: `linear-gradient(to bottom, transparent, ${col}66 28%, ${col} 50%, ${col}66 72%, transparent)`,
          filter:     `blur(${blurAmt}px)`,
        }}
      />
    </div>
  );
}

// ─── Milky Way band star generator ──────────────────────────────────────────

interface BandStar { x: number; y: number; sz: number; op: number }

function generateMilkyWayStars(
  rotation: number,
  bandWidth: number,
  density: number,
): BandStar[] {
  const count = density * 40;
  const rotRad = (rotation * Math.PI) / 180;
  const cosR = Math.cos(rotRad);
  const sinR = Math.sin(rotRad);
  const spreadPerp = bandWidth * 10;
  // Deterministic LCG
  let seed = 54321;
  const rand = () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const stars: BandStar[] = [];
  for (let i = 0; i < count; i++) {
    const t = rand() - 0.5;
    const perp = (rand() - 0.5) * spreadPerp;
    const x = 50 + t * 170 * cosR - perp * sinR;
    const y = 50 + t * 170 * sinR + perp * cosR;
    if (x < -2 || x > 102 || y < -2 || y > 102) continue;
    stars.push({ x, y, sz: rand() * 1.5 + 0.3, op: rand() * 0.55 + 0.15 });
  }
  return stars;
}

// ─── SpaceBackground props ────────────────────────────────────────────────────

export interface SpaceBackgroundProps {
  /**
   * Full or partial config. Any omitted keys fall back to DEFAULT_SPACE_CONFIG.
   * Pass `config={myConfig}` to fully override, or spread partials:
   *   config={{ ...DEFAULT_SPACE_CONFIG, nebulae: myNebulae }}
   */
  config?: SpaceConfig;
  /** Extra Tailwind / CSS classes applied to the root element */
  className?: string;
}

// ─── Component ────────────────────────────────────────────────────────────────

export function SpaceBackground({ config = DEFAULT_SPACE_CONFIG, className = "" }: SpaceBackgroundProps) {
  const { tinyStars, mediumStars, brightStars, dustMotes } = useSpaceBackground(config);

  const { nebulae, shooters, milkyWay, horizonGlow, baseGradient } = config;

  return (
    <div
      className={`relative w-full h-full overflow-hidden ${className}`}
      style={{ background: "#010012" }}
    >
      <style>{SPACE_KEYFRAMES}</style>

      {/* Void base gradient */}
      <div
        className="absolute inset-0"
        style={{ background: baseGradient }}
      />

      {/* Nebula clouds */}
      {nebulae.map((nb, i) => (
        <div
          key={i}
          style={{
            position:   "absolute",
            left:       `${nb.cx}%`,
            top:        `${nb.cy}%`,
            width:      `${nb.rw}%`,
            height:     `${nb.rh}%`,
            "--nb-rot": `${nb.rot}deg`,
            "--nb-op":  nb.op,
            background: `radial-gradient(ellipse at center, ${nb.col} 0%, transparent 70%)`,
            filter:     `blur(${nb.blur}px)`,
            opacity:    nb.op,
            animation:  `nebula-drift ${nb.dur}s ease-in-out infinite ${nb.del}s,
                         nebula-breathe ${(nb.dur * 0.65).toFixed(1)}s ease-in-out infinite ${nb.del}s`,
          } as React.CSSProperties}
        />
      ))}

      {/* Milky way — multi-layer diagonal band */}
      {milkyWay.enabled && (() => {
        const rot       = milkyWay.rotation;
        const bw        = milkyWay.bandWidth  ?? 1.0;
        const dens      = Math.round(milkyWay.density ?? 3);
        const hue       = milkyWay.hue        ?? 260;
        const c = (a: number) => `hsla(${hue}, 55%, 72%, ${a})`;
        const bandStars = generateMilkyWayStars(rot, bw, dens);
        return (
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              "--mw-op-min": milkyWay.opacityMin,
              "--mw-op-max": milkyWay.opacityMax,
              animation: `milky-breathe ${milkyWay.duration}s ease-in-out infinite`,
            } as React.CSSProperties}
          >
            {/* Outer diffuse halo */}
            <div style={{
              position: "absolute", top: "50%", left: "50%",
              width: "270%", height: `${bw * 44}%`,
              transform: `translate(-50%,-50%) rotate(${rot}deg)`,
              background: `radial-gradient(ellipse at center, ${c(0.14)} 0%, ${c(0.05)} 55%, transparent 70%)`,
              filter: "blur(42px)",
            }} />
            {/* Main band */}
            <div style={{
              position: "absolute", top: "50%", left: "50%",
              width: "235%", height: `${bw * 26}%`,
              transform: `translate(-50%,-50%) rotate(${rot}deg)`,
              background: `radial-gradient(ellipse at center, ${c(0.32)} 0%, ${c(0.15)} 42%, transparent 70%)`,
              filter: "blur(26px)",
            }} />
            {/* Bright core */}
            <div style={{
              position: "absolute", top: "50%", left: "50%",
              width: "195%", height: `${bw * 10}%`,
              transform: `translate(-50%,-50%) rotate(${rot}deg)`,
              background: `radial-gradient(ellipse at center, ${c(0.48)} 0%, ${c(0.22)} 44%, transparent 70%)`,
              filter: "blur(13px)",
            }} />
            {/* Inner bright thread */}
            <div style={{
              position: "absolute", top: "50%", left: "50%",
              width: "165%", height: `${bw * 3.5}%`,
              transform: `translate(-50%,-50%) rotate(${rot}deg)`,
              background: `radial-gradient(ellipse at center, hsla(${hue}, 70%, 88%, 0.60) 0%, transparent 70%)`,
              filter: "blur(7px)",
            }} />
            {/* Sub-bands (density >= 2) */}
            {dens >= 2 && (
              <>
                <div style={{
                  position: "absolute", top: "50%", left: "50%",
                  width: "175%", height: `${bw * 8}%`,
                  transform: `translate(-50%, calc(-50% - ${bw * 6}%)) rotate(${rot + 4}deg)`,
                  background: `radial-gradient(ellipse at center, ${c(0.20)} 0%, transparent 70%)`,
                  filter: "blur(22px)",
                }} />
                <div style={{
                  position: "absolute", top: "50%", left: "50%",
                  width: "155%", height: `${bw * 6}%`,
                  transform: `translate(-50%, calc(-50% + ${bw * 5}%)) rotate(${rot - 3}deg)`,
                  background: `radial-gradient(ellipse at center, ${c(0.16)} 0%, transparent 70%)`,
                  filter: "blur(20px)",
                }} />
              </>
            )}
            {/* Extra sub-bands (density >= 4) */}
            {dens >= 4 && (
              <div style={{
                position: "absolute", top: "50%", left: "50%",
                width: "135%", height: `${bw * 4.5}%`,
                transform: `translate(-50%, calc(-50% - ${bw * 11}%)) rotate(${rot + 7}deg)`,
                background: `radial-gradient(ellipse at center, ${c(0.12)} 0%, transparent 70%)`,
                filter: "blur(17px)",
              }} />
            )}
            {/* Star cluster dots along the band */}
            {dens >= 2 && bandStars.map((s, i) => (
              <div key={i} style={{
                position: "absolute",
                left: `${s.x}%`,
                top:  `${s.y}%`,
                width:  `${s.sz}px`,
                height: `${s.sz}px`,
                borderRadius: "50%",
                background: `hsla(${hue}, 30%, 92%, ${s.op})`,
              }} />
            ))}
          </div>
        );
      })()}

      {/* Horizon glow */}
      {horizonGlow.enabled && (
        <div
          style={{
            position:   "absolute",
            bottom: 0, left: 0, right: 0,
            height:     "28%",
            background: `radial-gradient(ellipse at 50% 100%, ${horizonGlow.color} 0%, transparent 80%)`,
            filter:     "blur(22px)",
            animation:  `horizon-pulse ${horizonGlow.duration}s ease-in-out infinite`,
          }}
        />
      )}

      {/* Upper-right blue-teal accent glow */}
      <div
        style={{
          position:   "absolute",
          top: 0, right: 0,
          width:  "35%",
          height: "35%",
          background: "radial-gradient(ellipse at 100% 0%, rgba(20,120,210,0.3) 0%, transparent 70%)",
          filter:     "blur(40px)",
        }}
      />

      {/* Dust motes */}
      {dustMotes.map((d, i) => (
        <div
          key={i}
          style={{
            position:     "absolute",
            left:         `${d.x}%`,
            top:          `${d.y}%`,
            width:        "1.5px",
            height:       "1.5px",
            borderRadius: "50%",
            background:   "rgba(200,190,255,0.9)",
            "--dust-op":  d.op,
            "--dust-dx":  `${d.dx}px`,
            opacity:      0,
            animation:    `dust-rise ${d.dur}s ease-in-out infinite ${d.del}s`,
          } as React.CSSProperties}
        />
      ))}

      {/* Tiny stars */}
      {tinyStars.map((s, i) => (
        <div
          key={i}
          style={{
            position:     "absolute",
            left:         `${s.x}%`,
            top:          `${s.y}%`,
            width:        `${s.sz}px`,
            height:       `${s.sz}px`,
            borderRadius: "50%",
            background:   s.col,
            "--star-op":  s.op,
            opacity:      s.op,
            animation:    `twinkle ${s.dur}s ease-in-out infinite ${s.del}s`,
            boxShadow:    s.sz > 1.2 ? `0 0 ${s.sz * 2}px ${s.col}88` : "none",
          } as React.CSSProperties}
        />
      ))}

      {/* Medium stars */}
      {mediumStars.map((s, i) => (
        <div
          key={i}
          style={{
            position:     "absolute",
            left:         `${s.x}%`,
            top:          `${s.y}%`,
            width:        `${s.sz + 0.6}px`,
            height:       `${s.sz + 0.6}px`,
            borderRadius: "50%",
            background:   s.col,
            "--star-op":  s.op + 0.1,
            opacity:      s.op + 0.1,
            animation:    `twinkle ${s.dur + 1}s ease-in-out infinite ${s.del}s`,
            boxShadow:    `0 0 ${(s.sz + 0.6) * 3}px ${s.col}99`,
          } as React.CSSProperties}
        />
      ))}

      {/* Bright cross-flare stars */}
      {brightStars.map((s, i) => (
        <StarFlare key={i} {...s} />
      ))}

      {/* Shooting stars */}
      {shooters.map((ss, i) => (
        <div
          key={i}
          style={{
            position:     "absolute",
            top:          `${ss.top}%`,
            left:         "-280px",
            width:        "220px",
            height:       "1.5px",
            borderRadius: "2px",
            background:   "linear-gradient(to right, transparent, rgba(255,255,255,0.95) 60%, rgba(200,220,255,0.5) 85%, transparent)",
            filter:       "blur(0.4px)",
            animation:    `shoot ${ss.dur}s linear infinite ${ss.del}s`,
          }}
        />
      ))}

      {/* Edge vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at 50% 50%, transparent 55%, rgba(0,0,6,0.75) 100%)",
        }}
      />
    </div>
  );
}
