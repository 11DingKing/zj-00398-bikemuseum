import BikeGallery from "@/components/BikeGallery";
import GearDecoration from "@/components/GearDecoration";
import FavoritesPanel from "@/components/FavoritesPanel";
import { useStore } from "@/store/useStore";
import { tourRoutes } from "@/data/museumData";
import { useMemo } from "react";

export default function Gallery() {
  const { activeRouteId } = useStore();
  const activeRoute = useMemo(
    () => tourRoutes.find((r) => r.id === activeRouteId),
    [activeRouteId],
  );

  return (
    <div className="relative h-screen w-screen overflow-hidden texture-paper vignette">
      <GearDecoration />

      <header className="relative z-10 flex items-center justify-between px-10 py-4 border-b border-copper-400/15 bg-gradient-to-b from-industry-900/50 to-transparent">
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="w-10 h-10 rounded-full year-badge flex items-center justify-center copper-glow">
              <span className="font-display text-parchment text-sm font-bold tracking-wider">
                鸽
              </span>
            </div>
            <div className="absolute -inset-1 rounded-full border border-copper-400/20" />
          </div>
          <div>
            <h1 className="font-display text-2xl text-copper-400 tracking-[0.25em]">
              车型陈列
            </h1>
            <p className="text-[10px] text-industry-400 font-body tracking-[0.3em] mt-0.5">
              BIKE COLLECTION
            </p>
          </div>
        </div>

        <div className="flex items-center gap-6">
          {activeRoute && (
            <div
              className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-body animate-fade-in"
              style={{
                background: `${activeRoute.color}15`,
                border: `1px solid ${activeRoute.color}30`,
              }}
            >
              <span>{activeRoute.icon}</span>
              <span style={{ color: activeRoute.color }}>
                {activeRoute.name}
              </span>
              <span className="text-industry-400">路线进行中</span>
            </div>
          )}
          <div className="text-right">
            <p className="font-display text-lg text-copper-300 tracking-wider">
              四大系列
            </p>
            <p className="text-[10px] text-industry-500 font-body">
              经典 · 竞技 · 童趣 · 工艺
            </p>
          </div>
          <div className="h-8 w-px bg-gradient-to-b from-transparent via-copper-400/30 to-transparent" />
          <div className="text-right">
            <p className="text-[11px] text-industry-400 font-body">
              按类别筛选浏览
            </p>
            <p className="text-[10px] text-industry-500 font-body">
              点击车型查看详细工艺
            </p>
          </div>
        </div>
      </header>

      <main className="relative z-10 flex h-[calc(100vh-68px)]">
        <div className="flex-1 overflow-hidden">
          <BikeGallery />
        </div>
        <aside className="w-64 flex-shrink-0 border-l border-copper-400/10 overflow-hidden">
          <FavoritesPanel />
        </aside>
      </main>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-copper-400/20 to-transparent z-10" />
    </div>
  );
}
