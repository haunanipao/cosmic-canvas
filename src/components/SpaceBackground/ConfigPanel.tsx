import { useState, useCallback, useEffect } from "react";
import { Settings2, X, Copy, Check, ChevronDown } from "lucide-react";
import type { SpaceConfig, StarPaletteKey, NebulaePresetKey } from "./types";
import {
  DEFAULT_SPACE_CONFIG,
  NEBULA_PRESETS,
  STAR_PALETTES,
  BRIGHT_STAR_PALETTES,
  generateShooters,
} from "./config";

// ─── Panel-internal state ─────────────────────────────────────────────────────
// More granular than SpaceConfig — individual sliders, presets, hue values.

interface PanelState {
  tinyCount:     number;
  mediumCount:   number;
  brightCount:   number;
  dustCount:     number;
  shooterCount:  number;
  starPalette:   StarPaletteKey;
  nebulaePreset: NebulaePresetKey;
  milkyEnabled:  boolean;
  milkyRotation: number;
  milkyOpacity:  number;
  milkyHue:      number;
  milkyBandWidth: number;
  milkyDensity:  number;
  horizonEnabled:   boolean;
  horizonHue:       number;
  horizonIntensity: number;
}

const INITIAL: PanelState = {
  tinyCount:     DEFAULT_SPACE_CONFIG.tinyStars.count,
  mediumCount:   DEFAULT_SPACE_CONFIG.mediumStars.count,
  brightCount:   DEFAULT_SPACE_CONFIG.brightStars.count,
  dustCount:     DEFAULT_SPACE_CONFIG.dustMotes.count,
  shooterCount:  6,
  starPalette:   "mixed",
  nebulaePreset: "cosmic",
  milkyEnabled:  true,
  milkyRotation: -28,
  milkyOpacity:  0.27,
  milkyHue:      260,
  milkyBandWidth: 1.0,
  milkyDensity:  3,
  horizonEnabled:   true,
  horizonHue:       8,
  horizonIntensity: 0.6,
};

// ─── Derive SpaceConfig from panel state ──────────────────────────────────────

function deriveConfig(s: PanelState): SpaceConfig {
  const r = s.horizonIntensity;
  const h = s.horizonHue;
  // Convert hue + intensity into an rgba for horizon glow
  // We go through HSL → approximate RGB for the dominant hue
  const horizonColor = `hsla(${h}, 85%, 55%, ${(r * 0.65).toFixed(2)})`;

  return {
    ...DEFAULT_SPACE_CONFIG,
    tinyStars:        { count: s.tinyCount,   seed: DEFAULT_SPACE_CONFIG.tinyStars.seed   },
    mediumStars:      { count: s.mediumCount,  seed: DEFAULT_SPACE_CONFIG.mediumStars.seed },
    brightStars:      { count: s.brightCount,  seed: DEFAULT_SPACE_CONFIG.brightStars.seed },
    dustMotes:        { count: s.dustCount,    seed: DEFAULT_SPACE_CONFIG.dustMotes.seed   },
    tinyStarColors:   STAR_PALETTES[s.starPalette],
    brightStarColors: BRIGHT_STAR_PALETTES[s.starPalette],
    nebulae:          NEBULA_PRESETS[s.nebulaePreset],
    shooters:         generateShooters(s.shooterCount),
    milkyWay: {
      ...DEFAULT_SPACE_CONFIG.milkyWay,
      enabled:    s.milkyEnabled,
      rotation:   s.milkyRotation,
      opacityMin: +(s.milkyOpacity * 0.55).toFixed(3),
      opacityMax: s.milkyOpacity,
      hue:        s.milkyHue,
      bandWidth:  s.milkyBandWidth,
      density:    s.milkyDensity,
    },
    horizonGlow: {
      enabled:  s.horizonEnabled,
      color:    horizonColor,
      duration: DEFAULT_SPACE_CONFIG.horizonGlow.duration,
    },
  };
}

// ─── Injected slider CSS ──────────────────────────────────────────────────────

const PANEL_CSS = `
  .sp-slider {
    -webkit-appearance: none;
    appearance: none;
    width: 100%;
    height: 3px;
    border-radius: 2px;
    background: rgba(255,255,255,0.12);
    outline: none;
    cursor: pointer;
  }
  .sp-slider::-webkit-slider-thumb {
    -webkit-appearance: none;
    width: 13px;
    height: 13px;
    border-radius: 50%;
    background: rgba(160,120,255,0.95);
    box-shadow: 0 0 6px rgba(140,100,255,0.7);
    cursor: pointer;
    transition: transform 0.15s, box-shadow 0.15s;
  }
  .sp-slider::-webkit-slider-thumb:hover {
    transform: scale(1.25);
    box-shadow: 0 0 10px rgba(160,120,255,0.9);
  }
  .sp-slider::-moz-range-thumb {
    width: 13px;
    height: 13px;
    border: none;
    border-radius: 50%;
    background: rgba(160,120,255,0.95);
    cursor: pointer;
  }
  .sp-hue-slider {
    -webkit-appearance: none;
    appearance: none;
    width: 100%;
    height: 6px;
    border-radius: 3px;
    background: linear-gradient(to right,
      hsl(0,85%,55%), hsl(30,85%,55%), hsl(60,85%,55%),
      hsl(120,85%,55%), hsl(180,85%,55%), hsl(220,85%,55%),
      hsl(260,85%,55%), hsl(300,85%,55%), hsl(330,85%,55%), hsl(360,85%,55%));
    outline: none;
    cursor: pointer;
  }
  .sp-hue-slider::-webkit-slider-thumb {
    -webkit-appearance: none;
    width: 14px;
    height: 14px;
    border-radius: 50%;
    border: 2px solid rgba(255,255,255,0.7);
    background: transparent;
    cursor: pointer;
    box-shadow: 0 0 4px rgba(0,0,0,0.5);
  }
  .sp-hue-slider::-moz-range-thumb {
    width: 14px;
    height: 14px;
    border-radius: 50%;
    border: 2px solid rgba(255,255,255,0.7);
    background: transparent;
    cursor: pointer;
  }
`;

// ─── Sub-components ───────────────────────────────────────────────────────────

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[10px] font-mono tracking-widest uppercase text-violet-300/60 mb-2.5 mt-4 first:mt-0">
      {children}
    </p>
  );
}

function SliderRow({
  label, value, min, max, step = 1, onChange, format,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (v: number) => void;
  format?: (v: number) => string;
}) {
  return (
    <div className="mb-3">
      <div className="flex justify-between items-center mb-1">
        <span className="text-[11px] text-white/50">{label}</span>
        <span className="text-[11px] font-mono text-white/70 tabular-nums">
          {format ? format(value) : value}
        </span>
      </div>
      <input
        type="range"
        className="sp-slider"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </div>
  );
}

function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="flex items-center justify-between mb-3">
      <span className="text-[11px] text-white/50">{label}</span>
      <button
        onClick={() => onChange(!checked)}
        className={`relative w-8 h-4 rounded-full transition-colors duration-200 ${
          checked ? "bg-violet-500/80" : "bg-white/15"
        }`}
      >
        <span
          className={`absolute top-0.5 left-0.5 w-3 h-3 rounded-full bg-white shadow transition-transform duration-200 ${
            checked ? "translate-x-4" : "translate-x-0"
          }`}
        />
      </button>
    </div>
  );
}

function PillGroup<T extends string>({
  options, value, onChange, label,
}: {
  options: { key: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
  label?: string;
}) {
  return (
    <div className="mb-3">
      {label && <span className="text-[11px] text-white/50 block mb-1.5">{label}</span>}
      <div className="flex flex-wrap gap-1.5">
        {options.map((o) => (
          <button
            key={o.key}
            onClick={() => onChange(o.key)}
            className={`px-2.5 py-1 rounded-md text-[10px] font-medium transition-all duration-150 border ${
              value === o.key
                ? "bg-violet-500/25 border-violet-400/50 text-violet-200"
                : "bg-white/5 border-white/10 text-white/40 hover:bg-white/10 hover:text-white/70 hover:border-white/20"
            }`}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

// ─── Collapsible section ──────────────────────────────────────────────────────

function Section({ title, children, defaultOpen = true }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-t border-white/6 pt-3 mt-1">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full mb-1 group"
      >
        <span className="text-[10px] font-mono tracking-widest uppercase text-violet-300/60 group-hover:text-violet-300/90 transition-colors">
          {title}
        </span>
        <ChevronDown
          size={11}
          className={`text-white/30 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && <div className="pt-1">{children}</div>}
    </div>
  );
}

// ─── Copy button ──────────────────────────────────────────────────────────────

function CopyConfigButton({ config }: { config: SpaceConfig }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    // Produce a clean JSON snapshot of the current config
    const output = JSON.stringify(config, null, 2);
    await navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <button
      onClick={copy}
      className={`w-full mt-4 flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-medium border transition-all duration-200 ${
        copied
          ? "bg-emerald-500/20 border-emerald-400/40 text-emerald-300"
          : "bg-white/6 border-white/12 text-white/60 hover:bg-violet-500/15 hover:border-violet-400/30 hover:text-white/90"
      }`}
    >
      {copied ? <Check size={12} /> : <Copy size={12} />}
      {copied ? "Copied to clipboard" : "Copy Config JSON"}
    </button>
  );
}

// ─── Main ConfigPanel ─────────────────────────────────────────────────────────

export interface ConfigPanelProps {
  onChange: (config: SpaceConfig) => void;
}

export function ConfigPanel({ onChange }: ConfigPanelProps) {
  const [open, setOpen] = useState(false);
  const [state, setState] = useState<PanelState>(INITIAL);
  const [derivedConfig, setDerivedConfig] = useState<SpaceConfig>(DEFAULT_SPACE_CONFIG);

  const update = useCallback(<K extends keyof PanelState>(key: K, value: PanelState[K]) => {
    setState((prev) => {
      const next = { ...prev, [key]: value };
      const config = deriveConfig(next);
      setDerivedConfig(config);
      onChange(config);
      return next;
    });
  }, [onChange]);

  // Sync on first open
  useEffect(() => {
    if (open) {
      const config = deriveConfig(state);
      setDerivedConfig(config);
    }
  // only fire once when opened
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const NEBULA_OPTIONS: { key: NebulaePresetKey; label: string }[] = [
    { key: "cosmic",  label: "Cosmic"  },
    { key: "inferno", label: "Inferno" },
    { key: "glacial", label: "Glacial" },
    { key: "aurora",  label: "Aurora"  },
    { key: "dream",   label: "Dream"   },
  ];

  const PALETTE_OPTIONS: { key: StarPaletteKey; label: string }[] = [
    { key: "mixed", label: "Mixed"  },
    { key: "cool",  label: "Cool"   },
    { key: "warm",  label: "Warm"   },
    { key: "mono",  label: "Mono"   },
  ];

  return (
    <>
      <style>{PANEL_CSS}</style>

      {/* Trigger button */}
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="Toggle scene controls"
        className={`fixed top-6 right-6 z-50 w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-md border transition-all duration-300 ${
          open
            ? "bg-violet-500/30 border-violet-400/50 text-violet-200 shadow-[0_0_20px_rgba(140,100,255,0.4)]"
            : "bg-white/8 border-white/15 text-white/50 hover:bg-white/14 hover:text-white/90 hover:border-white/25"
        }`}
      >
        {open ? <X size={15} /> : <Settings2 size={15} />}
      </button>

      {/* Panel */}
      <div
        className={`fixed top-[68px] right-6 z-50 w-72 rounded-2xl border border-white/10 bg-black/60 backdrop-blur-xl shadow-[0_0_60px_rgba(0,0,0,0.8)] overflow-hidden transition-all duration-300 origin-top-right ${
          open
            ? "opacity-100 scale-100 pointer-events-auto"
            : "opacity-0 scale-95 pointer-events-none"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-white/8">
          <div>
            <p className="text-white/90 text-[13px] font-semibold">Scene Controls</p>
            <p className="text-white/35 text-[10px] mt-0.5">Tune the background live</p>
          </div>
          <button
            onClick={() => setOpen(false)}
            className="text-white/30 hover:text-white/70 transition-colors"
          >
            <X size={14} />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="px-4 py-3 overflow-y-auto max-h-[66vh]">

          {/* Stars */}
          <Section title="Stars" defaultOpen>
            <SliderRow label="Tiny stars"   value={state.tinyCount}   min={20}  max={600} onChange={(v) => update("tinyCount",   v)} />
            <SliderRow label="Medium stars" value={state.mediumCount} min={10}  max={200} onChange={(v) => update("mediumCount", v)} />
            <SliderRow label="Flare stars"  value={state.brightCount} min={0}   max={30}  onChange={(v) => update("brightCount", v)} />
            <PillGroup
              label="Color palette"
              options={PALETTE_OPTIONS}
              value={state.starPalette}
              onChange={(v) => update("starPalette", v)}
            />
          </Section>

          {/* Nebulae */}
          <Section title="Nebulae" defaultOpen>
            <PillGroup
              options={NEBULA_OPTIONS}
              value={state.nebulaePreset}
              onChange={(v) => update("nebulaePreset", v)}
            />
          </Section>

          {/* Milky Way */}
          <Section title="Milky Way" defaultOpen={false}>
            <Toggle label="Enabled" checked={state.milkyEnabled} onChange={(v) => update("milkyEnabled", v)} />
            {/* Colour tint */}
            <div className="mb-3">
              <div className="flex justify-between items-center mb-1.5">
                <span className="text-[11px] text-white/50">Colour Tint</span>
                <span
                  className="w-4 h-4 rounded-full border border-white/20 shadow inline-block"
                  style={{ background: `hsl(${state.milkyHue}, 55%, 65%)` }}
                />
              </div>
              <input
                type="range"
                className="sp-hue-slider"
                min={0} max={360}
                value={state.milkyHue}
                onChange={(e) => update("milkyHue", Number(e.target.value))}
              />
            </div>
            <SliderRow
              label="Rotation"
              value={state.milkyRotation}
              min={-80} max={0}
              onChange={(v) => update("milkyRotation", v)}
              format={(v) => `${v}°`}
            />
            <SliderRow
              label="Band Width"
              value={state.milkyBandWidth}
              min={0.3} max={2.5} step={0.1}
              onChange={(v) => update("milkyBandWidth", v)}
              format={(v) => v.toFixed(1)}
            />
            <SliderRow
              label="Brightness"
              value={state.milkyOpacity}
              min={0.05} max={0.7} step={0.01}
              onChange={(v) => update("milkyOpacity", v)}
              format={(v) => v.toFixed(2)}
            />
            <SliderRow
              label="Star Density"
              value={state.milkyDensity}
              min={1} max={5} step={1}
              onChange={(v) => update("milkyDensity", v)}
              format={(v) => (["Sparse", "Light", "Medium", "Rich", "Dense"][v - 1] ?? String(v))}
            />
          </Section>

          {/* Horizon */}
          <Section title="Horizon Glow" defaultOpen={false}>
            <Toggle label="Enabled" checked={state.horizonEnabled} onChange={(v) => update("horizonEnabled", v)} />
            <div className="mb-3">
              <div className="flex justify-between items-center mb-1.5">
                <span className="text-[11px] text-white/50">Hue</span>
                <span
                  className="w-4 h-4 rounded-full border border-white/20 shadow"
                  style={{ background: `hsl(${state.horizonHue}, 85%, 55%)` }}
                />
              </div>
              <input
                type="range"
                className="sp-hue-slider"
                min={0} max={360}
                value={state.horizonHue}
                onChange={(e) => update("horizonHue", Number(e.target.value))}
              />
            </div>
            <SliderRow
              label="Intensity"
              value={state.horizonIntensity}
              min={0.1} max={1.0} step={0.01}
              onChange={(v) => update("horizonIntensity", v)}
              format={(v) => v.toFixed(2)}
            />
          </Section>

          {/* Shooting Stars */}
          <Section title="Shooting Stars" defaultOpen={false}>
            <SliderRow
              label="Count"
              value={state.shooterCount}
              min={0} max={14}
              onChange={(v) => update("shooterCount", v)}
            />
          </Section>

          {/* Dust */}
          <Section title="Dust Motes" defaultOpen={false}>
            <SliderRow
              label="Count"
              value={state.dustCount}
              min={0} max={120}
              onChange={(v) => update("dustCount", v)}
            />
          </Section>

          <CopyConfigButton config={derivedConfig} />
        </div>
      </div>
    </>
  );
}
