import { useState } from "react";
import { Copy, Check } from "lucide-react";
import {
  SpaceBackground,
  useSpaceBackground,
  DEFAULT_SPACE_CONFIG,
} from "../components/SpaceBackground";
import type { SpaceConfig } from "../components/SpaceBackground";
import { SPACE_KEYFRAMES } from "../components/SpaceBackground";

// ─── Scoped hook demo config: fewer stars, warm red-orange palette ────────────

const HOOK_DEMO_CONFIG: SpaceConfig = {
  ...DEFAULT_SPACE_CONFIG,
  tinyStars:   { count: 80,  seed: 55555 },
  mediumStars: { count: 20,  seed: 66666 },
  brightStars: { count: 4,   seed: 77777 },
  dustMotes:   { count: 10,  seed: 88888 },
  nebulae: [
    { cx: 30, cy: 40, rw: 60, rh: 50, rot: -10, col: "rgba(200,60,20,0.55)",  blur: 60, op: 0.5,  dur: 30, del: 0  },
    { cx: 70, cy: 60, rw: 50, rh: 40, rot:  12, col: "rgba(220,120,15,0.45)", blur: 70, op: 0.42, dur: 38, del: 5  },
    { cx: 50, cy: 25, rw: 45, rh: 35, rot:  -5, col: "rgba(160,20,100,0.4)",  blur: 75, op: 0.38, dur: 44, del: 10 },
  ],
  shooters: [
    { top: 20, dur: 9,  del: 4  },
    { top: 55, dur: 12, del: 16 },
  ],
  horizonGlow: { enabled: true, color: "rgba(220,80,20,0.5)", duration: 16 },
};

// ─── Code snippets ────────────────────────────────────────────────────────────

const COMPONENT_SNIPPET = `import { SpaceBackground } from "@/components/SpaceBackground";
import { DEFAULT_SPACE_CONFIG } from "@/components/SpaceBackground";

// Full-page background — zero config needed
export function MyPage() {
  return (
    <div className="relative size-full">
      <SpaceBackground config={DEFAULT_SPACE_CONFIG} />

      {/* Your content floats on top */}
      <div className="absolute inset-0 flex items-center justify-center">
        <h1 className="text-white text-4xl">Hello, space.</h1>
      </div>
    </div>
  );
}`;

const OVERRIDE_SNIPPET = `import { SpaceBackground, DEFAULT_SPACE_CONFIG } from "@/components/SpaceBackground";
import type { SpaceConfig } from "@/components/SpaceBackground";

// Override just the parts you want
const myConfig: SpaceConfig = {
  ...DEFAULT_SPACE_CONFIG,
  brightStars: { count: 30, seed: 777 },
  horizonGlow: {
    enabled:  true,
    color:    "rgba(20,100,200,0.5)",
    duration: 15,
  },
  nebulae: [
    {
      cx: 50, cy: 50, rw: 80, rh: 60, rot: -15,
      col: "rgba(20,68,218,0.62)",
      blur: 90, op: 0.55, dur: 40, del: 0,
    },
  ],
};

<SpaceBackground config={myConfig} />`;

const HOOK_SNIPPET = `import { useSpaceBackground, DEFAULT_SPACE_CONFIG, SPACE_KEYFRAMES } from "@/components/SpaceBackground";

// Use the hook directly to render stars into your own container
function MySceneOverlay() {
  const { tinyStars, brightStars } = useSpaceBackground(DEFAULT_SPACE_CONFIG);

  return (
    <div className="relative w-full h-64 overflow-hidden rounded-xl">
      <style>{SPACE_KEYFRAMES}</style>

      {tinyStars.map((s, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: \`\${s.x}%\`,
            top: \`\${s.y}%\`,
            width: \`\${s.sz}px\`,
            height: \`\${s.sz}px\`,
            borderRadius: "50%",
            background: s.col,
            opacity: s.op,
            animation: \`twinkle \${s.dur}s ease-in-out infinite \${s.del}s\`,
          }}
        />
      ))}
    </div>
  );
}`;

// ─── Reusable sub-components ──────────────────────────────────────────────────

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={copy}
      className="flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-all duration-200 bg-white/8 hover:bg-white/15 text-white/50 hover:text-white/90 border border-white/10 hover:border-white/25"
    >
      {copied ? <Check size={11} className="text-emerald-400" /> : <Copy size={11} />}
      {copied ? "Copied" : "Copy"}
    </button>
  );
}

function CodeBlock({ code, label }: { code: string; label: string }) {
  return (
    <div className="rounded-xl overflow-hidden border border-white/10 bg-black/40 backdrop-blur-sm">
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/8 bg-white/4">
        <span className="text-[11px] font-mono text-white/40 tracking-wide uppercase">{label}</span>
        <CopyButton text={code} />
      </div>
      <pre className="overflow-x-auto p-4 text-[11.5px] leading-relaxed font-mono text-slate-300">
        <code>{code}</code>
      </pre>
    </div>
  );
}

function PanelLabel({ tag, title, sub }: { tag: string; title: string; sub: string }) {
  return (
    <div className="mb-3">
      <span className="inline-block px-2 py-0.5 rounded text-[10px] font-mono font-semibold tracking-widest uppercase bg-violet-500/20 text-violet-300 border border-violet-400/25 mb-2">
        {tag}
      </span>
      <h3 className="text-white/90 font-semibold text-sm">{title}</h3>
      <p className="text-white/40 text-xs mt-0.5">{sub}</p>
    </div>
  );
}

// ─── Hook demo: renders star elements into a scoped div ───────────────────────

function HookDemoScene() {
  const { tinyStars, mediumStars, brightStars, dustMotes } = useSpaceBackground(HOOK_DEMO_CONFIG);

  return (
    <div className="relative w-full h-full overflow-hidden" style={{ background: "#010012" }}>
      <style>{SPACE_KEYFRAMES}</style>

      {/* Nebulae rendered inline to match scoped config */}
      {HOOK_DEMO_CONFIG.nebulae.map((nb, i) => (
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
            animation:  `nebula-drift ${nb.dur}s ease-in-out infinite ${nb.del}s, nebula-breathe ${(nb.dur * 0.65).toFixed(1)}s ease-in-out infinite ${nb.del}s`,
          } as React.CSSProperties}
        />
      ))}

      {/* Horizon glow */}
      <div
        style={{
          position:   "absolute",
          bottom: 0, left: 0, right: 0,
          height:     "30%",
          background: `radial-gradient(ellipse at 50% 100%, ${HOOK_DEMO_CONFIG.horizonGlow.color} 0%, transparent 80%)`,
          filter:     "blur(18px)",
          animation:  `horizon-pulse ${HOOK_DEMO_CONFIG.horizonGlow.duration}s ease-in-out infinite`,
        }}
      />

      {/* Stars from the hook */}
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
          } as React.CSSProperties}
        />
      ))}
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

      {/* Shooting stars */}
      {HOOK_DEMO_CONFIG.shooters.map((ss, i) => (
        <div
          key={i}
          style={{
            position:     "absolute",
            top:          `${ss.top}%`,
            left:         "-280px",
            width:        "180px",
            height:       "1.5px",
            borderRadius: "2px",
            background:   "linear-gradient(to right, transparent, rgba(255,255,255,0.95) 60%, rgba(200,220,255,0.5) 85%, transparent)",
            filter:       "blur(0.4px)",
            animation:    `shoot ${ss.dur}s linear infinite ${ss.del}s`,
          }}
        />
      ))}

      {/* Hook label watermark */}
      <div className="absolute top-3 left-3 px-2 py-1 rounded font-mono text-[10px] text-white/30 border border-white/10 bg-black/30 backdrop-blur-sm">
        useSpaceBackground()
      </div>
    </div>
  );
}

// ─── Demo page ────────────────────────────────────────────────────────────────

export function DemoPage() {
  return (
    <div className="absolute inset-0 overflow-y-auto">
      <div className="min-h-full px-6 pt-10 pb-24 max-w-6xl mx-auto">

        {/* Header */}
        <div className="mb-10">
          <p className="text-[11px] font-mono tracking-widest uppercase text-violet-300/70 mb-2">
            SpaceBackground
          </p>
          <h1 className="text-white text-3xl font-semibold tracking-tight mb-2">
            Usage Demo
          </h1>
          <p className="text-white/40 text-sm max-w-lg">
            Two ways to integrate the space background — as a drop-in component with a
            config prop, or via the hook for full control over individual elements.
          </p>
        </div>

        {/* ── Side-by-side live previews ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-8">

          {/* Panel A — Full component */}
          <div>
            <PanelLabel
              tag="component"
              title="<SpaceBackground />"
              sub="Drop-in, full-area. Pass a config or use the default."
            />
            <div className="rounded-xl overflow-hidden border border-white/10 h-56 relative">
              <SpaceBackground config={DEFAULT_SPACE_CONFIG} />
              <div className="absolute top-3 left-3 px-2 py-1 rounded font-mono text-[10px] text-white/30 border border-white/10 bg-black/30 backdrop-blur-sm">
                {"<SpaceBackground />"}
              </div>
            </div>
          </div>

          {/* Panel B — Hook demo */}
          <div>
            <PanelLabel
              tag="hook"
              title="useSpaceBackground(config)"
              sub="Raw element arrays. Render them however you like."
            />
            <div className="rounded-xl overflow-hidden border border-white/10 h-56">
              <HookDemoScene />
            </div>
          </div>
        </div>

        {/* ── Code snippets ── */}
        <div className="space-y-5">
          <CodeBlock
            label="component · basic usage"
            code={COMPONENT_SNIPPET}
          />
          <CodeBlock
            label="component · config override"
            code={OVERRIDE_SNIPPET}
          />
          <CodeBlock
            label="hook · useSpaceBackground"
            code={HOOK_SNIPPET}
          />
        </div>

        {/* ── Config reference table ── */}
        <div className="mt-8 rounded-xl border border-white/10 bg-black/30 backdrop-blur-sm overflow-hidden">
          <div className="px-4 py-2.5 border-b border-white/8 bg-white/4">
            <span className="text-[11px] font-mono text-white/40 tracking-wide uppercase">SpaceConfig reference</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs font-mono">
              <thead>
                <tr className="border-b border-white/8">
                  <th className="text-left px-4 py-2.5 text-white/30 font-medium">key</th>
                  <th className="text-left px-4 py-2.5 text-white/30 font-medium">type</th>
                  <th className="text-left px-4 py-2.5 text-white/30 font-medium">description</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {[
                  ["tinyStars",    "StarLayerConfig",        "count + seed for the smallest star field"],
                  ["mediumStars",  "StarLayerConfig",        "count + seed for mid-size stars"],
                  ["brightStars",  "BrightStarLayerConfig",  "count + seed for cross-flare stars"],
                  ["dustMotes",    "DustLayerConfig",        "count + seed for rising dust particles"],
                  ["nebulae",      "NebulaConfig[]",         "array of nebula blobs (position, color, blur, animation)"],
                  ["shooters",     "ShooterConfig[]",        "shooting star entries (top %, duration, delay)"],
                  ["milkyWay",     "MilkyWayConfig",         "diagonal band — toggle, rotation, opacity range, duration"],
                  ["horizonGlow",  "HorizonGlowConfig",      "bottom glow — toggle, rgba color, pulse duration"],
                  ["baseGradient", "string?",                "CSS gradient string for the void base layer"],
                ].map(([key, type, desc]) => (
                  <tr key={key} className="hover:bg-white/3 transition-colors">
                    <td className="px-4 py-2.5 text-violet-300">{key}</td>
                    <td className="px-4 py-2.5 text-amber-300/70">{type}</td>
                    <td className="px-4 py-2.5 text-white/40">{desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}
