import { useState, useMemo } from "react";
import { nationalGiftData, regions, tourRoutes } from "@/data/museumData";
import { useStore } from "@/store/useStore";
import MuseumImage from "@/components/MuseumImage";
import { giftPlaceholderSvg } from "@/lib/utils";
import { Gift, MapPin, Sparkles, X, CheckCircle2 } from "lucide-react";

export default function NationalGift() {
  const {
    selectedRegion,
    setRegion,
    activeRouteId,
    visitedGifts,
    markGiftVisited,
  } = useStore();
  const [selectedGift, setSelectedGift] = useState<string | null>(null);

  const activeRoute = useMemo(
    () => tourRoutes.find((r) => r.id === activeRouteId),
    [activeRouteId],
  );
  const routeGiftIds = useMemo(
    () => (activeRoute ? activeRoute.giftIds : []),
    [activeRoute],
  );

  const filtered = nationalGiftData.filter((g) => g.region === selectedRegion);
  const selectedGiftData = nationalGiftData.find((g) => g.id === selectedGift);

  const handleGiftClick = (giftId: string) => {
    setSelectedGift(giftId);
    markGiftVisited(giftId);
  };

  return (
    <div className="flex flex-col h-full">
      <div className="px-5 pt-5 pb-3">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-9 h-9 rounded-lg bg-rust-500/20 flex items-center justify-center border border-rust-400/30">
            <Gift size={18} className="text-rust-400" />
          </div>
          <div>
            <h2 className="font-display text-lg text-copper-400 tracking-[0.15em]">
              国礼车专题
            </h2>
            <p className="text-[10px] text-industry-400 font-body">
              轮上国宝 · 外交情谊
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {regions.map((region) => (
            <button
              key={region}
              onClick={() => {
                setRegion(region);
                setSelectedGift(null);
              }}
              className={`px-3 py-1.5 rounded-full text-xs font-body transition-all duration-300 border relative overflow-hidden ${
                selectedRegion === region
                  ? "bg-gradient-to-r from-rust-500 to-copper-500 text-parchment border-transparent shadow-lg shadow-rust-500/20"
                  : "border-copper-400/30 text-copper-300 hover:border-copper-400/60 hover:text-copper-200 hover:bg-copper-400/5"
              }`}
            >
              {region}
            </button>
          ))}
        </div>

        {activeRoute && routeGiftIds.length > 0 && (
          <div
            className="mt-2 flex items-center gap-2 px-2.5 py-1 rounded-full text-[10px] font-body animate-fade-in"
            style={{
              background: `${activeRoute.color}12`,
              border: `1px solid ${activeRoute.color}25`,
              color: activeRoute.color,
            }}
          >
            <span>{activeRoute.icon}</span>
            <span>
              路线含{" "}
              {filtered.filter((g) => routeGiftIds.includes(g.id)).length}{" "}
              件国礼
            </span>
          </div>
        )}
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-2 space-y-3 pr-3">
        {filtered.map((gift, idx) => {
          const isInRoute = routeGiftIds.includes(gift.id);
          const isVisited = visitedGifts.includes(gift.id);
          const dimmed = activeRouteId !== null && !isInRoute;

          return (
            <div
              key={gift.id}
              className={`rounded-lg overflow-hidden transition-all duration-500 cursor-pointer group hover:border-copper-400/50 hover:shadow-lg hover:shadow-copper-400/10 relative ${
                dimmed ? "opacity-30" : ""
              }`}
              style={{
                background: isInRoute
                  ? `linear-gradient(145deg, ${activeRoute?.color}10, rgba(42,42,42,0.9) 40%)`
                  : undefined,
                border: isInRoute
                  ? `1px solid ${activeRoute?.color}30`
                  : "1px solid rgba(196,149,106,0.15)",
                animationDelay: `${idx * 100}ms`,
              }}
              onClick={() => handleGiftClick(gift.id)}
            >
              {isInRoute && (
                <div
                  className="absolute top-0 left-0 right-0 h-0.5"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${activeRoute?.color}60, transparent)`,
                  }}
                />
              )}
              <div className="relative h-32 overflow-hidden">
                <MuseumImage
                  src={gift.image}
                  alt={gift.model}
                  fallback={giftPlaceholderSvg}
                  className="transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-industry-900 via-industry-900/40 to-transparent" />
                <div className="absolute top-2 right-2 flex items-center gap-1">
                  {isInRoute && isVisited && (
                    <div
                      className="w-6 h-6 rounded-full backdrop-blur-sm flex items-center justify-center"
                      style={{ background: `${activeRoute?.color}30` }}
                    >
                      <CheckCircle2
                        size={12}
                        style={{ color: activeRoute?.color }}
                      />
                    </div>
                  )}
                  {!isVisited && (
                    <div className="w-6 h-6 rounded-full bg-copper-400/20 backdrop-blur-sm flex items-center justify-center">
                      <Sparkles size={12} className="text-copper-300" />
                    </div>
                  )}
                </div>
                <div className="absolute bottom-2 left-3 right-3">
                  <div className="flex items-center gap-1.5">
                    <MapPin size={12} className="text-rust-400 flex-shrink-0" />
                    <span className="font-display text-xs text-parchment">
                      {gift.country} · {gift.recipient}
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-3">
                <p className="font-display text-sm text-copper-300 mb-2 leading-tight">
                  {gift.model}
                </p>
                <div className="space-y-1.5">
                  <p className="text-[11px] text-industry-300 font-body leading-relaxed">
                    <span className="text-copper-400 font-medium">
                      车身元素：
                    </span>
                    {gift.element.length > 25
                      ? gift.element.slice(0, 25) + "…"
                      : gift.element}
                  </p>
                  <p className="text-[11px] text-industry-400 font-body leading-relaxed line-clamp-2">
                    <span className="text-copper-400/80 font-medium">
                      寓意：
                    </span>
                    {gift.meaning}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {selectedGiftData && (
        <div
          className="absolute inset-0 modal-overlay z-50 flex items-center justify-center p-6"
          onClick={() => setSelectedGift(null)}
        >
          <div
            className="card-industrial rounded-xl max-w-md w-full animate-fade-in-up overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-52">
              <MuseumImage
                src={selectedGiftData.image}
                alt={selectedGiftData.model}
                fallback={giftPlaceholderSvg}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-industry-900 via-industry-900/30 to-transparent" />
              <button
                onClick={() => setSelectedGift(null)}
                className="absolute top-3 right-3 w-8 h-8 rounded-full bg-industry-900/60 backdrop-blur flex items-center justify-center text-industry-300 hover:text-copper-300 transition-colors"
              >
                <X size={16} />
              </button>
              <div className="absolute bottom-4 left-5 right-5">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-7 h-7 rounded-full bg-rust-500/30 flex items-center justify-center">
                    <Gift size={14} className="text-rust-400" />
                  </div>
                  <span className="font-display text-sm text-copper-300">
                    {selectedGiftData.region} · {selectedGiftData.country}
                  </span>
                </div>
                <h3 className="font-display text-xl text-parchment">
                  {selectedGiftData.model}
                </h3>
                <p className="text-xs text-industry-300 mt-1 font-body">
                  受赠人：{selectedGiftData.recipient}
                </p>
              </div>
            </div>

            <div className="p-5 space-y-4">
              <div className="card-industrial rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles size={14} className="text-copper-400" />
                  <span className="font-display text-sm text-copper-300">
                    车身元素
                  </span>
                </div>
                <p className="text-sm text-parchment/90 font-body leading-relaxed">
                  {selectedGiftData.element}
                </p>
              </div>

              <div className="card-industrial rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <MapPin size={14} className="text-rust-400" />
                  <span className="font-display text-sm text-copper-300">
                    文化寓意
                  </span>
                </div>
                <p className="text-sm text-parchment/90 font-body leading-relaxed">
                  {selectedGiftData.meaning}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
