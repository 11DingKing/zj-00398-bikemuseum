import { useMemo } from "react";
import { tourRoutes } from "@/data/museumData";
import { useStore, getRouteProgress } from "@/store/useStore";
import { Map, RotateCcw, CheckCircle2, Circle } from "lucide-react";

export default function TourRoutePanel() {
  const {
    activeRouteId,
    setActiveRoute,
    visitedTimeline,
    visitedGifts,
    visitedBikes,
    resetTour,
  } = useStore();

  const progress = useMemo(
    () => getRouteProgress(activeRouteId),
    [activeRouteId, visitedTimeline, visitedGifts, visitedBikes],
  );

  const activeRoute = tourRoutes.find((r) => r.id === activeRouteId);

  return (
    <div className="flex flex-col h-full">
      <div className="px-5 pt-5 pb-3">
        <div className="flex items-center gap-2 mb-1">
          <div className="w-9 h-9 rounded-lg bg-copper-400/15 flex items-center justify-center border border-copper-400/25">
            <Map size={18} className="text-copper-400" />
          </div>
          <div>
            <h2 className="font-display text-lg text-copper-400 tracking-[0.15em]">
              馆内讲解路线
            </h2>
            <p className="text-[10px] text-industry-400 font-body">
              选择路线 · 跟随导览
            </p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-1 space-y-2">
        {tourRoutes.map((route) => {
          const isActive = activeRouteId === route.id;
          const rProgress = useMemo(
            () => getRouteProgress(route.id),
            [route.id, visitedTimeline, visitedGifts, visitedBikes],
          );

          return (
            <button
              key={route.id}
              onClick={() => setActiveRoute(isActive ? null : route.id)}
              className={`w-full text-left rounded-lg p-3 transition-all duration-500 border relative overflow-hidden group ${
                isActive
                  ? "border-copper-400/50 shadow-lg shadow-copper-400/10"
                  : "border-copper-400/15 hover:border-copper-400/35 hover:shadow-md hover:shadow-copper-400/5"
              }`}
              style={{
                background: isActive
                  ? `linear-gradient(145deg, rgba(42,42,42,0.95) 0%, rgba(30,30,30,0.98) 100%)`
                  : `linear-gradient(145deg, rgba(36,36,36,0.9) 0%, rgba(22,22,22,0.95) 100%)`,
              }}
            >
              {isActive && (
                <div
                  className="absolute top-0 left-0 w-full h-0.5"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${route.color}88, transparent)`,
                  }}
                />
              )}

              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center text-lg flex-shrink-0 transition-all duration-300"
                  style={{
                    background: isActive
                      ? `${route.color}25`
                      : `${route.color}12`,
                    border: `1px solid ${route.color}${isActive ? "50" : "25"}`,
                  }}
                >
                  {route.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span
                      className={`font-display text-sm tracking-wider transition-colors duration-300 ${
                        isActive ? "text-parchment" : "text-copper-300"
                      }`}
                    >
                      {route.name}
                    </span>
                    {isActive && (
                      <span className="text-[9px] text-industry-400 font-body">
                        {route.subtitle}
                      </span>
                    )}
                  </div>
                  <p className="text-[10px] text-industry-400 font-body line-clamp-1 mt-0.5">
                    {route.description}
                  </p>
                </div>
              </div>

              {isActive && (
                <div className="mt-2.5 animate-fade-in">
                  <div className="flex items-center justify-between text-[10px] text-industry-400 font-body mb-1.5">
                    <span>路线进度</span>
                    <span className="text-copper-300">
                      {rProgress.visited}/{rProgress.total} 展项
                    </span>
                  </div>
                  <div className="h-1.5 bg-industry-700 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-700 ease-out"
                      style={{
                        width: `${rProgress.percent}%`,
                        background: `linear-gradient(90deg, ${route.color}cc, ${route.color})`,
                      }}
                    />
                  </div>

                  <div className="flex items-center gap-3 mt-2.5 text-[10px] text-industry-400 font-body">
                    <span className="flex items-center gap-1">
                      <Circle size={8} className="text-copper-400/50" />
                      {route.timelineYears.length} 年代
                    </span>
                    <span className="flex items-center gap-1">
                      <Circle size={8} className="text-copper-400/50" />
                      {route.giftIds.length} 国礼
                    </span>
                    <span className="flex items-center gap-1">
                      <Circle size={8} className="text-copper-400/50" />
                      {route.bikeIds.length} 车型
                    </span>
                  </div>
                </div>
              )}
            </button>
          );
        })}
      </div>

      {activeRoute && (
        <div className="px-5 py-3 border-t border-copper-400/10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CheckCircle2 size={14} className="text-copper-400" />
              <span className="text-xs text-copper-300 font-body">
                完成 {progress.percent}%
              </span>
            </div>
            <button
              onClick={resetTour}
              className="flex items-center gap-1.5 text-[10px] text-industry-400 hover:text-copper-300 font-body transition-colors"
            >
              <RotateCcw size={12} />
              重置路线
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
