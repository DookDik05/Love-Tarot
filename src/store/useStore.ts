import { create } from "zustand";
import { Reading, UserStats } from "../types";

interface AppState {
  currentReading: Reading | null;
  history: Reading[];
  stats: UserStats | null;
  setCurrentReading: (reading: Reading | null) => void;
  setHistory: (history: Reading[]) => void;
  setStats: (stats: UserStats) => void;
  addReading: (reading: Reading) => Promise<void>;
  fetchHistory: () => Promise<void>;
  fetchStats: () => Promise<void>;
}

export const useStore = create<AppState>((set, get) => ({
  currentReading: null,
  history: [],
  stats: null,

  setCurrentReading: (reading) => set({ currentReading: reading }),
  setHistory: (history) => set({ history }),
  setStats: (stats) => set({ stats }),

  addReading: async (reading) => {
    try {
      const response = await fetch("/api/readings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(reading),
      });
      const data = await response.json();
      set({ currentReading: data });
      get().fetchHistory();
      get().fetchStats();
    } catch (error) {
      console.error("Failed to add reading:", error);
    }
  },

  fetchHistory: async () => {
    try {
      const response = await fetch("/api/readings");
      const data = await response.json();
      set({ history: data });
    } catch (error) {
      console.error("Failed to fetch history:", error);
    }
  },

  fetchStats: async () => {
    try {
      const response = await fetch("/api/analytics");
      const data = await response.json();
      set({ stats: data });
    } catch (error) {
      console.error("Failed to fetch stats:", error);
    }
  },
}));
