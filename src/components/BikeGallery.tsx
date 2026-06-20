import {
  bikeModelData,
  bikeCategories,
  type BikeCategory,
} from "@/data/museumData";
import { useStore } from "@/store/useStore";
import { X, Bike, Calendar, Layers } from "lucide-react";

const categoryIcons: Record<BikeCategory, string> = {
  二八大杠: "🚲",
  竞技公路车: "🏁",
  儿童车: "🎈",
  漆画工艺车: "🎨",
};

export default function BikeGallery() {
  const { selectedCategory, setCategory, selectedBikeId, setSelectedBikeId } =
    useStore();
  const filtered = bikeModelData.filter((b) => b.category === selectedCategory);
  const selectedBike = bikeModelData.find((b) => b.id === selectedBikeId);

  return (
    <div className="flex flex-col h-full">
      <div className="px-8 pt-6 pb-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="h-px w-10 bg-copper-400/50" />
              <h2 className="font-display text-2xl text-copper-400 tracking-[0.2em]">
                车型陈列
              </h2>
              <div className="h-px w-10 bg-copper-400/50" />
            </div>
            <p className="text-xs text-industry-400 font-body pl-13 tracking-wider">
              按类别筛选 · 探索飞鸽七十载车型演变
            </p>
          </div>
          <div className="text-right">
            <p className="font-display text-2xl text-copper-400">
              {filtered.length}
            </p>
            <p className="text-[10px] text-industry-400 font-body">款车型</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {bikeCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setCategory(cat);
                setSelectedBikeId(null);
              }}
              className={`px-5 py-2 rounded-full text-sm font-body transition-all duration-300 border flex items-center gap-2 ${
                selectedCategory === cat
                  ? "bg-gradient-to-r from-rust-500/90 to-copper-500/90 text-parchment border-transparent shadow-lg shadow-copper-500/20"
                  : "border-copper-400/30 text-copper-300 hover:border-copper-400/60 hover:text-copper-200 hover:bg-copper-400/5"
              }`}
            >
              <span className="text-base">{categoryIcons[cat]}</span>
              <span>{cat}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-8 pb-8 pt-2">
        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map((bike, idx) => (
            <div
              key={bike.id}
              className="card-industrial rounded-xl overflow-hidden cursor-pointer transition-all duration-500 group hover:border-copper-400/50 hover:shadow-xl hover:shadow-copper-400/10 hover:-translate-y-1"
              style={{ animationDelay: `${idx * 60}ms` }}
              onClick={() => setSelectedBikeId(bike.id)}
            >
              <div className="relative h-44 overflow-hidden">
                <img
                  src={bike.image}
                  alt={bike.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-industry-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute top-3 left-3">
                  <span className="px-2.5 py-1 rounded-full bg-industry-900/70 backdrop-blur-sm text-[10px] text-copper-300 font-body border border-copper-400/30">
                    {bike.year}年
                  </span>
                </div>
                <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
                  <span className="text-xs text-parchment font-body">
                    点击查看详情 →
                  </span>
                </div>
              </div>
              <div className="p-4">
                <div className="flex items-start gap-2.5 mb-2">
                  <div className="w-8 h-8 rounded-lg bg-copper-400/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Bike size={16} className="text-copper-400" />
                  </div>
                  <div>
                    <h3 className="font-display text-base text-copper-300 leading-tight">
                      {bike.name}
                    </h3>
                    <p className="text-[11px] text-industry-400 font-body mt-0.5">
                      {bike.category}
                    </p>
                  </div>
                </div>
                <p className="text-xs text-industry-300 font-body leading-relaxed line-clamp-2 pl-10.5">
                  {bike.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedBike && (
        <div
          className="absolute inset-0 modal-overlay z-50 flex items-center justify-center p-8"
          onClick={() => setSelectedBikeId(null)}
        >
          <div
            className="card-industrial rounded-2xl max-w-3xl w-full animate-fade-in-up overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-72">
              <img
                src={selectedBike.image}
                alt={selectedBike.name}
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-industry-900 via-industry-900/40 to-transparent" />
              <button
                onClick={() => setSelectedBikeId(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-industry-900/60 backdrop-blur-sm flex items-center justify-center text-industry-300 hover:text-copper-300 hover:bg-industry-800/80 transition-all"
              >
                <X size={20} />
              </button>
              <div className="absolute bottom-6 left-6 right-6">
                <div className="flex items-center gap-3 mb-2">
                  <span className="px-3 py-1 rounded-full bg-copper-400/20 backdrop-blur-sm text-copper-300 text-xs font-body border border-copper-400/40">
                    {categoryIcons[selectedBike.category]}{" "}
                    {selectedBike.category}
                  </span>
                </div>
                <h3 className="font-display text-3xl text-parchment tracking-wide">
                  {selectedBike.name}
                </h3>
              </div>
            </div>

            <div className="p-6">
              <div className="grid grid-cols-2 gap-4 mb-5">
                <div className="card-industrial rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Calendar size={16} className="text-copper-400" />
                    <span className="font-display text-sm text-copper-400">
                      出厂年代
                    </span>
                  </div>
                  <p className="text-parchment text-lg font-display">
                    {selectedBike.year}年代
                  </p>
                </div>
                <div className="card-industrial rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Layers size={16} className="text-copper-400" />
                    <span className="font-display text-sm text-copper-400">
                      车型分类
                    </span>
                  </div>
                  <p className="text-parchment text-lg font-display">
                    {selectedBike.category}
                  </p>
                </div>
              </div>

              <div className="card-industrial rounded-xl p-5">
                <div className="flex items-center gap-2 mb-3">
                  <Bike size={18} className="text-rust-400" />
                  <span className="font-display text-base text-copper-300">
                    工艺与细节
                  </span>
                </div>
                <p className="text-parchment/90 text-sm font-body leading-relaxed">
                  {selectedBike.details}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
