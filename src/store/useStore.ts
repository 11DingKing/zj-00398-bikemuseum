import { create } from "zustand";

interface MuseumState {
  selectedYear: string | null;
  selectedRegion: string;
  selectedCategory: string;
  selectedBikeId: string | null;
  setYear: (year: string | null) => void;
  setRegion: (region: string) => void;
  setCategory: (category: string) => void;
  setSelectedBikeId: (id: string | null) => void;
}

export const useStore = create<MuseumState>((set) => ({
  selectedYear: null,
  selectedRegion: "亚洲",
  selectedCategory: "二八大杠",
  selectedBikeId: null,
  setYear: (year) => set({ selectedYear: year }),
  setRegion: (region) => set({ selectedRegion: region }),
  setCategory: (category) => set({ selectedCategory: category }),
  setSelectedBikeId: (id) => set({ selectedBikeId: id }),
}));
