import { useEffect, useState, useRef, useMemo } from "react";
import { metricData, tourRoutes } from "@/data/museumData";
import { useStore, getRouteProgress } from "@/store/useStore";
import { Factory, Bike, Gift, Cpu, Map, Heart } from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  production: <Factory size={22} className="text-copper-400" />,
  models: <Bike size={22} className="text-copper-400" />,
  gifts: <Gift size={22} className="text-copper-400" />,
  smart: <Cpu size={22} className="text-copper-400" />,
};

function AnimatedNumber({
  value,
  suffix,
  unit,
  duration = 2000,
}: {
  value: number;
  suffix: string;
  unit: string;
  duration?: number;
}) {
  const [display, setDisplay] = useState(0);
  const startTime = useRef<number | null>(null);
  const rafRef = useRef<number>(0);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setHasAnimated(true), 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!hasAnimated) return;
    startTime.current = null;

    const animate = (timestamp: number) => {
      if (!startTime.current) startTime.current = timestamp;
      const progress = Math.min((timestamp - startTime.current) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      setDisplay(eased * value);

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(animate);
      }
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [value, duration, hasAnimated]);

  const formatNumber = (n: number) => {
    if (value >= 100000000) {
      const yi = n / 100000000;
      return yi.toFixed(1);
    }
    if (value >= 10000) {
      const wan = n / 10000;
      return wan.toFixed(0);
    }
    return Math.floor(n).toLocaleString();
  };

  const getUnitLabel = () => {
    if (value >= 100000000) return "亿";
    if (value >= 10000) return "万";
    return unit;
  };

  return (
    <div className="flex items-baseline justify-center">
      <span className="font-display text-4xl text-copper-400 tabular-nums tracking-tight">
        {formatNumber(display)}
      </span>
      <span className="font-display text-base text-copper-300 ml-1">
        {getUnitLabel()}
      </span>
      <span className="text-xs text-industry-400 ml-1 font-body">{suffix}</span>
    </div>
  );
}

export default function MetricPanel() {
  const {
    activeRouteId,
    favorites,
    visitedTimeline,
    visitedGifts,
    visitedBikes,
  } = useStore();

  const activeRoute = useMemo(
    () => tourRoutes.find((r) => r.id === activeRouteId),
    [activeRouteId],
  );

  const progress = useMemo(
    () => getRouteProgress(activeRouteId),
    [activeRouteId, visitedTimeline, visitedGifts, visitedBikes],
  );

  return (
    <div className="flex flex-col h-full">
      <div className="px-5 pt-5 pb-3">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-1 h-4 bg-copper-400/60 rounded" />
          <h2 className="font-display text-lg text-copper-400 tracking-[0.15em]">
            品牌数据
          </h2>
        </div>
        <p className="text-[10px] text-industry-400 font-body pl-3">
          飞鸽七十载 · 匠造成果一览
        </p>
      </div>

      {activeRoute && (
        <div className="px-5 pb-3 animate-fade-in">
          <div
            className="rounded-lg p-4 relative overflow-hidden"
            style={{
              background: `linear-gradient(145deg, ${activeRoute.color}12, rgba(42,42,42,0.9) 60%)`,
              border: `1px solid ${activeRoute.color}25`,
            }}
          >
            <div
              className="absolute top-0 left-0 right-0 h-0.5"
              style={{
                background: `linear-gradient(90deg, transparent, ${activeRoute.color}50, transparent)`,
              }}
            />
            <div className="flex items-center gap-2 mb-3">
              <Map size={16} style={{ color: activeRoute.color }} />
              <span
                className="font-display text-sm"
                style={{ color: activeRoute.color }}
              >
                {activeRoute.name}
              </span>
            </div>
            <div className="flex items-center justify-between text-[10px] text-industry-400 font-body mb-2">
              <span>路线进度</span>
              <span style={{ color: activeRoute.color }}>
                {progress.percent}%
              </span>
            </div>
            <div className="h-2 bg-industry-700 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-700 ease-out"
                style={{
                  width: `${progress.percent}%`,
                  background: `linear-gradient(90deg, ${activeRoute.color}cc, ${activeRoute.color})`,
                }}
              />
            </div>
            <div className="flex items-center justify-between mt-3 text-[9px] text-industry-400 font-body">
              <span>
                已看 {progress.visited}/{progress.total} 展项
              </span>
              <span>收藏 {favorites.length} 款</span>
            </div>
          </div>
        </div>
      )}

      <div className="flex-1 px-5 py-2 space-y-3 overflow-y-auto">
        {metricData.map((metric, idx) => (
          <div
            key={metric.key}
            className="card-industrial rounded-lg p-4 relative overflow-hidden group hover:border-copper-400/40 transition-all duration-500"
            style={{ animationDelay: `${idx * 150}ms` }}
          >
            <div className="absolute top-0 right-0 w-16 h-16 opacity-5">
              <div className="absolute top-2 right-2 w-12 h-12 border border-copper-400 rounded-full" />
              <div className="absolute top-4 right-4 w-8 h-8 border border-copper-400 rounded-full" />
            </div>

            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-copper-400/10 flex items-center justify-center border border-copper-400/20">
                {iconMap[metric.key]}
              </div>
              <div>
                <p className="text-sm text-industry-200 font-body">
                  {metric.label}
                </p>
              </div>
            </div>

            <div className="pl-13">
              <AnimatedNumber
                value={metric.value}
                suffix={metric.suffix}
                unit={metric.unit}
              />
            </div>

            <div className="mt-3 h-0.5 bg-industry-600 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-rust-500 via-copper-400 to-copper-300 rounded-full transition-all duration-1000 ease-out"
                style={{
                  width: `${Math.min((metric.value / (metric.key === "production" ? 120000000 : metric.key === "models" ? 250 : metric.key === "gifts" ? 40 : 20)) * 100, 100)}%`,
                  animationDelay: `${idx * 200 + 300}ms`,
                }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="px-5 py-4">
        <div className="card-industrial rounded-lg p-4 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-copper-400/40 to-transparent" />
          <p className="font-display text-xs text-copper-400 mb-2 text-center tracking-wider">
            · 品牌铭言 ·
          </p>
          <p className="text-sm text-parchment/90 font-body text-center leading-relaxed">
            "飞鸽传万里，车轮载春秋"
          </p>
          <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-copper-400/40 to-transparent" />
        </div>
      </div>
    </div>
  );
}
