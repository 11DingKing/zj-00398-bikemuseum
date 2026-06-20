import { useEffect, useRef, useState } from "react";
import { timelineData } from "@/data/museumData";
import { useStore } from "@/store/useStore";
import {
  X,
  Bike,
  Wrench,
  BookOpen,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

export default function Timeline() {
  const { selectedYear, setYear } = useStore();
  const scrollRef = useRef<HTMLDivElement>(null);
  const nodeRef = useRef<Map<string, HTMLDivElement>>(new Map());
  const [hoveredYear, setHoveredYear] = useState<string | null>(null);

  useEffect(() => {
    if (selectedYear && nodeRef.current.has(selectedYear)) {
      const el = nodeRef.current.get(selectedYear)!;
      el.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
    }
  }, [selectedYear]);

  const scrollBy = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 300;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  const selectedNode = timelineData.find((n) => n.year === selectedYear);

  return (
    <div className="flex flex-col h-full">
      <div className="px-8 pt-6 pb-2">
        <div className="flex items-center justify-center flex-col">
          <div className="flex items-center gap-4 mb-2">
            <div className="h-px w-12 bg-copper-400/40" />
            <h2 className="font-display text-2xl text-copper-400 tracking-[0.3em] whitespace-nowrap">
              七十载飞鸽路
            </h2>
            <div className="h-px w-12 bg-copper-400/40" />
          </div>
          <p className="text-xs text-industry-400 font-body tracking-[0.2em]">
            点击年份节点 · 探索代表车型 · 工艺突破 · 社会记忆
          </p>
        </div>
        <div className="flex justify-end gap-2 -mt-10 relative z-10">
          <button
            onClick={() => scrollBy("left")}
            className="w-8 h-8 rounded-full border border-copper-400/30 flex items-center justify-center text-copper-400/60 hover:text-copper-300 hover:border-copper-400/60 transition-all"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            onClick={() => scrollBy("right")}
            className="w-8 h-8 rounded-full border border-copper-400/30 flex items-center justify-center text-copper-400/60 hover:text-copper-300 hover:border-copper-400/60 transition-all"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex-1 overflow-x-auto overflow-y-hidden px-8 relative scrollbar-thin"
      >
        <div className="relative flex items-center min-w-max h-full">
          <div className="absolute top-1/2 left-0 right-0 h-[2px] timeline-line -translate-y-1/2" />
          <div className="absolute top-1/2 left-0 right-0 h-[6px] -translate-y-1/2 opacity-20">
            <div
              className="h-full w-full"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(90deg, transparent, transparent 20px, rgba(196,149,106,0.3) 20px, rgba(196,149,106,0.3) 22px)",
              }}
            />
          </div>

          <div className="flex items-center gap-16 relative z-10 py-8">
            {timelineData.map((node, idx) => {
              const isActive = selectedYear === node.year;
              const isHovered = hoveredYear === node.year;
              return (
                <div
                  key={node.year}
                  ref={(el) => {
                    if (el) nodeRef.current.set(node.year, el);
                  }}
                  className="flex flex-col items-center cursor-pointer group relative"
                  style={{ animationDelay: `${idx * 80}ms` }}
                  onClick={() => setYear(isActive ? null : node.year)}
                  onMouseEnter={() => setHoveredYear(node.year)}
                  onMouseLeave={() => setHoveredYear(null)}
                >
                  <div
                    className={`absolute -top-2 left-1/2 -translate-x-1/2 transition-all duration-300 ${
                      isHovered || isActive
                        ? "opacity-100 -translate-y-0"
                        : "opacity-0 translate-y-2"
                    }`}
                  >
                    <div className="card-industrial rounded px-3 py-1.5 whitespace-nowrap">
                      <p className="font-display text-xs text-copper-300 text-center">
                        {node.title}
                      </p>
                    </div>
                    <div className="w-2 h-2 bg-industry-700 border-r border-b border-copper-400/30 rotate-45 mx-auto -mt-1" />
                  </div>

                  <div className="relative">
                    <div
                      className={`absolute inset-0 rounded-full transition-all duration-500 ${
                        isActive
                          ? "scale-150 opacity-30 animate-ping-slow"
                          : isHovered
                            ? "scale-125 opacity-20"
                            : "scale-100 opacity-0"
                      }`}
                      style={{
                        background:
                          "radial-gradient(circle, rgba(196,149,106,0.4) 0%, transparent 70%)",
                      }}
                    />
                    <div
                      className={`year-badge w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 relative z-10 ${
                        isActive
                          ? "scale-125 ring-2 ring-copper-300/70 ring-offset-2 ring-offset-industry-800"
                          : "group-hover:scale-115 group-hover:ring-1 group-hover:ring-copper-400/50"
                      }`}
                    >
                      <span className="font-display text-parchment text-base font-bold tracking-wider">
                        {node.year.slice(2)}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 mt-3">
                    <div
                      className={`w-1 h-1 rounded-full transition-colors duration-300 ${
                        isActive ? "bg-copper-400" : "bg-industry-500"
                      }`}
                    />
                    <span
                      className={`text-xs font-body transition-colors duration-300 ${
                        isActive
                          ? "text-copper-300 font-semibold"
                          : "text-industry-400"
                      }`}
                    >
                      {node.year}
                    </span>
                    <div
                      className={`w-1 h-1 rounded-full transition-colors duration-300 ${
                        isActive ? "bg-copper-400" : "bg-industry-500"
                      }`}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="px-8 pb-6">
        <div className="flex items-center justify-between text-[10px] text-industry-500 font-body">
          <span>1950 · 新中国第一辆</span>
          <div className="flex-1 mx-4 h-px bg-gradient-to-r from-transparent via-copper-400/20 to-transparent" />
          <span>智能骑行时代 · 2020</span>
        </div>
      </div>

      {selectedNode && (
        <div
          className="absolute inset-0 modal-overlay z-50 flex items-center justify-center p-8"
          onClick={() => setYear(null)}
        >
          <div
            className="card-industrial rounded-xl p-0 max-w-4xl w-full animate-fade-in-up overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-56 overflow-hidden">
              <img
                src={selectedNode.image}
                alt={selectedNode.model}
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-industry-900 via-industry-900/50 to-transparent" />
              <button
                onClick={() => setYear(null)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-industry-900/60 backdrop-blur flex items-center justify-center text-industry-300 hover:text-copper-300 hover:bg-industry-800/80 transition-all"
              >
                <X size={18} />
              </button>
              <div className="absolute bottom-4 left-6 right-6">
                <div className="flex items-center gap-3">
                  <span className="year-badge inline-block px-3 py-1 rounded-full font-display text-parchment text-sm">
                    {selectedNode.year}
                  </span>
                  <h3 className="font-display text-2xl text-parchment tracking-wide">
                    {selectedNode.title}
                  </h3>
                </div>
              </div>
            </div>

            <div className="p-6">
              <div className="grid grid-cols-3 gap-4">
                <div className="card-industrial rounded-lg p-5 group hover:border-rust-400/40 transition-all">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-8 h-8 rounded-full bg-rust-500/20 flex items-center justify-center">
                      <Bike size={16} className="text-rust-400" />
                    </div>
                    <span className="font-display text-copper-300 text-sm tracking-wider">
                      代表车型
                    </span>
                  </div>
                  <p className="text-parchment text-sm font-body leading-relaxed">
                    {selectedNode.model}
                  </p>
                </div>

                <div className="card-industrial rounded-lg p-5 group hover:border-copper-400/40 transition-all">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-8 h-8 rounded-full bg-copper-500/20 flex items-center justify-center">
                      <Wrench size={16} className="text-copper-400" />
                    </div>
                    <span className="font-display text-copper-300 text-sm tracking-wider">
                      工艺突破
                    </span>
                  </div>
                  <p className="text-parchment text-sm font-body leading-relaxed">
                    {selectedNode.craftsmanship}
                  </p>
                </div>

                <div className="card-industrial rounded-lg p-5 group hover:border-moss/40 transition-all">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-8 h-8 rounded-full bg-moss/20 flex items-center justify-center">
                      <BookOpen size={16} className="text-moss" />
                    </div>
                    <span className="font-display text-copper-300 text-sm tracking-wider">
                      社会记忆
                    </span>
                  </div>
                  <p className="text-parchment text-sm font-body leading-relaxed">
                    {selectedNode.socialMemory}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
