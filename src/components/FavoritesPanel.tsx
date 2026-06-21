import { bikeModelData } from "@/data/museumData";
import { useStore } from "@/store/useStore";
import { Heart, X, Bike } from "lucide-react";

export default function FavoritesPanel() {
  const { favorites, toggleFavorite, setSelectedBikeId } = useStore();

  const favoriteBikes = bikeModelData.filter((b) => favorites.includes(b.id));

  if (favorites.length === 0) {
    return (
      <div className="flex flex-col h-full">
        <div className="px-4 pt-4 pb-2">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-rust-500/15 flex items-center justify-center border border-rust-400/20">
              <Heart size={14} className="text-rust-400" />
            </div>
            <div>
              <h3 className="font-display text-sm text-copper-400 tracking-[0.1em]">
                临时收藏
              </h3>
              <p className="text-[9px] text-industry-400 font-body">
                喜欢的车型加入收藏
              </p>
            </div>
          </div>
        </div>
        <div className="flex-1 flex items-center justify-center px-4">
          <div className="text-center">
            <Heart size={24} className="text-industry-600 mx-auto mb-2" />
            <p className="text-[10px] text-industry-500 font-body">
              还没有收藏车型
            </p>
            <p className="text-[9px] text-industry-600 font-body mt-0.5">
              在车型陈列中点击 ♡ 收藏
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      <div className="px-4 pt-4 pb-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-rust-500/15 flex items-center justify-center border border-rust-400/20">
              <Heart size={14} className="text-rust-400" />
            </div>
            <div>
              <h3 className="font-display text-sm text-copper-400 tracking-[0.1em]">
                临时收藏
              </h3>
              <p className="text-[9px] text-industry-400 font-body">
                {favorites.length} 款车型
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-1 space-y-2">
        {favoriteBikes.map((bike) => (
          <div
            key={bike.id}
            className="card-industrial rounded-lg p-2.5 flex items-center gap-2.5 group cursor-pointer hover:border-copper-400/40 transition-all duration-300"
            onClick={() => {
              setSelectedBikeId(bike.id);
              useStore.getState().markBikeVisited(bike.id);
            }}
          >
            <div className="w-12 h-12 rounded-md overflow-hidden flex-shrink-0 border border-copper-400/20">
              <img
                src={bike.image}
                alt={bike.name}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-display text-xs text-copper-300 truncate">
                {bike.name}
              </p>
              <p className="text-[9px] text-industry-400 font-body mt-0.5">
                {bike.year}年 · {bike.category}
              </p>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                toggleFavorite(bike.id);
              }}
              className="w-6 h-6 rounded-full flex items-center justify-center text-rust-400 hover:bg-rust-500/20 transition-colors flex-shrink-0"
            >
              <X size={12} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
