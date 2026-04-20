import { create } from "zustand";

type SimulationStore = {
  isStartSimulate: boolean;

  // actions
  setIsStartSimulate: (value: boolean) => void;
  resetStartSimulate: () => void;
};

export const useSimulationStore = create<SimulationStore>((set) => ({
  isStartSimulate: false,

  setIsStartSimulate: (value) => set({ isStartSimulate: value }),

  resetStartSimulate: () => set({ isStartSimulate: false }),
}));