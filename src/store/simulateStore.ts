import { create } from "zustand";
import { completeGateSimulation } from "../services/simulation";

type SimulationStore = {
  isStartSimulate: boolean;

  // actions
  setIsStartSimulate: (value: boolean) => void;
  resetStartSimulate: () => void;
  completeGateSimulation: (gateUd: number, status: string) => Promise<boolean>;
  
};

export const useSimulationStore = create<SimulationStore>((set) => ({
  isStartSimulate: false,

  setIsStartSimulate: (value) => set({ isStartSimulate: value }),

  resetStartSimulate: () => set({ isStartSimulate: false }),
    completeGateSimulation: async (gateId, status) => {
    if (!gateId) return false;

    try {
      await completeGateSimulation({gateId,status})
      //console.log(`Gate ${gateId} completed with status: ${status}`);
      return true; 
    } catch (error) {
      console.error("Failed to complete gate:", error);
      return false;
    }
  },
}));