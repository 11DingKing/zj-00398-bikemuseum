import Timeline from "@/components/Timeline";
import NationalGift from "@/components/NationalGift";
import MetricPanel from "@/components/MetricPanel";
import GearDecoration from "@/components/GearDecoration";
import TourRoutePanel from "@/components/TourRoutePanel";
import FavoritesPanel from "@/components/FavoritesPanel";
import { useStore } from "@/store/useStore";
import { tourRoutes } from "@/data/museumData";
import { useMemo } from "react";

export default function Home() {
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
                飞
              </span>
            </div>
            <div className="absolute -inset-1 rounded-full border border-copper-400/20" />
          </div>
          <div>
            <h1 className="font-display text-2xl text-copper-400 tracking-[0.25em]">
              飞鸽品牌文化馆
            </h1>
            <p className="text-[10px] text-industry-400 font-body tracking-[0.3em] mt-0.5">
              FEIGE BRAND CULTURE HALL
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
              1950 — 至今
            </p>
            <p className="text-[10px] text-industry-500 font-body">
              七十余载匠心传承
            </p>
          </div>
          <div className="h-8 w-px bg-gradient-to-b from-transparent via-copper-400/30 to-transparent" />
          <div className="text-right">
            <p className="text-[11px] text-industry-400 font-body">
              纯前端互动展示
            </p>
            <p className="text-[10px] text-industry-500 font-body">
              数据存储于浏览器本地
            </p>
          </div>
        </div>
      </header>

      <main className="relative z-10 flex h-[calc(100vh-68px)]">
        <aside className="w-72 flex-shrink-0 border-r border-copper-400/10 overflow-hidden relative">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-copper-400/20 to-transparent" />
          <TourRoutePanel />
        </aside>

        <aside className="w-80 flex-shrink-0 border-r border-copper-400/10 overflow-hidden relative">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-copper-400/20 to-transparent" />
          <NationalGift />
        </aside>

        <section className="flex-1 overflow-hidden relative">
          <Timeline />
        </section>

        <aside className="w-72 flex-shrink-0 border-l border-copper-400/10 overflow-hidden relative flex flex-col">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-copper-400/20 to-transparent" />
          <div className="flex-1 overflow-hidden">
            <MetricPanel />
          </div>
          <div className="border-t border-copper-400/10 h-48 flex-shrink-0 overflow-hidden">
            <FavoritesPanel />
          </div>
        </aside>
      </main>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-copper-400/20 to-transparent z-10" />
    </div>
  );
}
