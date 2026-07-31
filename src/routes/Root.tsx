import { useState, useCallback } from "react";
import { Outlet, NavLink } from "react-router";
import { Layers, BookOpen } from "lucide-react";
import { SpaceBackground, ConfigPanel } from "../components/SpaceBackground";
import { DEFAULT_SPACE_CONFIG } from "../components/SpaceBackground";
import type { SpaceConfig } from "../components/SpaceBackground";

export function Root() {
  const [config, setConfig] = useState<SpaceConfig>(DEFAULT_SPACE_CONFIG);

  const handleConfigChange = useCallback((next: SpaceConfig) => {
    setConfig(next);
  }, []);

  return (
    <div className="relative size-full overflow-hidden">
      {/* Persistent space background — controlled by ConfigPanel */}
      <SpaceBackground config={config} />

      {/* Route content */}
      <div className="absolute inset-0">
        <Outlet />
      </div>

      {/* Scene controls panel — bottom-right */}
      <ConfigPanel onChange={handleConfigChange} />

      {/* Route nav — bottom-center */}
      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex gap-2">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 backdrop-blur-md border ${
              isActive
                ? "bg-white/15 border-white/30 text-white shadow-[0_0_20px_rgba(140,100,255,0.4)]"
                : "bg-white/5 border-white/10 text-white/60 hover:bg-white/10 hover:text-white/90 hover:border-white/20"
            }`
          }
        >
          <Layers size={14} />
          Background
        </NavLink>

        <NavLink
          to="/demo"
          className={({ isActive }) =>
            `flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 backdrop-blur-md border ${
              isActive
                ? "bg-white/15 border-white/30 text-white shadow-[0_0_20px_rgba(140,100,255,0.4)]"
                : "bg-white/5 border-white/10 text-white/60 hover:bg-white/10 hover:text-white/90 hover:border-white/20"
            }`
          }
        >
          <BookOpen size={14} />
          Usage Demo
        </NavLink>
      </nav>
    </div>
  );
}
