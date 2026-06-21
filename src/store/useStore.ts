import { create } from "zustand";
import { tourRoutes } from "@/data/museumData";

const STORAGE_KEY = "feige-museum-tour";

interface PersistedState {
  activeRouteId: string | null;
  favorites: string[];
  visitedTimeline: string[];
  visitedGifts: string[];
  visitedBikes: string[];
}

function loadPersisted(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    /* ignore */
  }
  return {
    activeRouteId: null,
    favorites: [],
    visitedTimeline: [],
    visitedGifts: [],
    visitedBikes: [],
  };
}

function persist(state: PersistedState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* ignore */
  }
}

interface MuseumState {
  selectedYear: string | null;
  selectedRegion: string;
  selectedCategory: string;
  selectedBikeId: string | null;
  selectedGift: string | null;
  activeRouteId: string | null;
  favorites: string[];
  visitedTimeline: string[];
  visitedGifts: string[];
  visitedBikes: string[];
  setYear: (year: string | null) => void;
  setRegion: (region: string) => void;
  setCategory: (category: string) => void;
  setSelectedBikeId: (id: string | null) => void;
  setSelectedGift: (id: string | null) => void;
  setActiveRoute: (routeId: string | null) => void;
  toggleFavorite: (bikeId: string) => void;
  markGiftVisited: (giftId: string) => void;
  markBikeVisited: (bikeId: string) => void;
  resetViewState: () => void;
  resetTour: () => void;
}

const initial = loadPersisted();

export const useStore = create<MuseumState>((set, get) => ({
  selectedYear: null,
  selectedRegion: "亚洲",
  selectedCategory: "二八大杠",
  selectedBikeId: null,
  selectedGift: null,
  activeRouteId: initial.activeRouteId,
  favorites: initial.favorites,
  visitedTimeline: initial.visitedTimeline,
  visitedGifts: initial.visitedGifts,
  visitedBikes: initial.visitedBikes,

  setYear: (year) => {
    set({ selectedYear: year, selectedGift: null, selectedBikeId: null });
    if (year) {
      const state = get();
      if (!state.visitedTimeline.includes(year)) {
        const updated = [...state.visitedTimeline, year];
        set({ visitedTimeline: updated });
        persist({
          activeRouteId: state.activeRouteId,
          favorites: state.favorites,
          visitedTimeline: updated,
          visitedGifts: state.visitedGifts,
          visitedBikes: state.visitedBikes,
        });
      }
    }
  },

  setRegion: (region) => set({ selectedRegion: region, selectedGift: null }),
  setCategory: (category) =>
    set({ selectedCategory: category, selectedBikeId: null }),
  setSelectedBikeId: (id) =>
    set({ selectedBikeId: id, selectedYear: null, selectedGift: null }),
  setSelectedGift: (id) =>
    set({ selectedGift: id, selectedYear: null, selectedBikeId: null }),

  setActiveRoute: (routeId) => {
    set({
      activeRouteId: routeId,
      selectedYear: null,
      selectedGift: null,
      selectedBikeId: null,
    });
    const state = get();
    persist({
      activeRouteId: routeId,
      favorites: state.favorites,
      visitedTimeline: state.visitedTimeline,
      visitedGifts: state.visitedGifts,
      visitedBikes: state.visitedBikes,
    });
  },

  resetViewState: () => {
    set({
      selectedYear: null,
      selectedRegion: "亚洲",
      selectedCategory: "二八大杠",
      selectedBikeId: null,
      selectedGift: null,
    });
  },

  toggleFavorite: (bikeId) => {
    const state = get();
    const favorites = state.favorites.includes(bikeId)
      ? state.favorites.filter((id) => id !== bikeId)
      : [...state.favorites, bikeId];
    set({ favorites });
    persist({
      activeRouteId: state.activeRouteId,
      favorites,
      visitedTimeline: state.visitedTimeline,
      visitedGifts: state.visitedGifts,
      visitedBikes: state.visitedBikes,
    });
  },

  markGiftVisited: (giftId) => {
    const state = get();
    if (!state.visitedGifts.includes(giftId)) {
      const updated = [...state.visitedGifts, giftId];
      set({ visitedGifts: updated });
      persist({
        activeRouteId: state.activeRouteId,
        favorites: state.favorites,
        visitedTimeline: state.visitedTimeline,
        visitedGifts: updated,
        visitedBikes: state.visitedBikes,
      });
    }
  },

  markBikeVisited: (bikeId) => {
    const state = get();
    if (!state.visitedBikes.includes(bikeId)) {
      const updated = [...state.visitedBikes, bikeId];
      set({ visitedBikes: updated });
      persist({
        activeRouteId: state.activeRouteId,
        favorites: state.favorites,
        visitedTimeline: state.visitedTimeline,
        visitedGifts: state.visitedGifts,
        visitedBikes: updated,
      });
    }
  },

  resetTour: () => {
    const state = {
      activeRouteId: null,
      favorites: [],
      visitedTimeline: [],
      visitedGifts: [],
      visitedBikes: [],
    };
    set(state);
    persist(state);
  },
}));

export function getRouteProgress(routeId: string | null) {
  if (!routeId) return { total: 0, visited: 0, percent: 0 };
  const route = tourRoutes.find((r) => r.id === routeId);
  if (!route) return { total: 0, visited: 0, percent: 0 };
  const state = useStore.getState();
  const total =
    route.timelineYears.length + route.giftIds.length + route.bikeIds.length;
  const visitedTimeline = route.timelineYears.filter((y) =>
    state.visitedTimeline.includes(y),
  ).length;
  const visitedGifts = route.giftIds.filter((g) =>
    state.visitedGifts.includes(g),
  ).length;
  const visitedBikes = route.bikeIds.filter((b) =>
    state.visitedBikes.includes(b),
  ).length;
  const visited = visitedTimeline + visitedGifts + visitedBikes;
  return {
    total,
    visited,
    percent: total > 0 ? Math.round((visited / total) * 100) : 0,
  };
}
