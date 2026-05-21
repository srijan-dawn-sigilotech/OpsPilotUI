import { create } from "zustand";
type RunbookStatus = "ACTIVE" | "COMPLETED" | any;

type MyTaskState = {
  runbookDetails: any;
  setRunbookDetails: (data: any) => void;
  clearRunbookDetails: () => void;
  myTaskFilterStatus: RunbookStatus;
  setMyTaskFilterStatus: (status: RunbookStatus) => void;
};

export const useMyTaskStore = create<MyTaskState>((set) => ({
  runbookDetails: null,
  setRunbookDetails: (data) => set({ runbookDetails: data }),
  clearRunbookDetails: () => set({ runbookDetails: null }),
    myTaskFilterStatus: "ACTIVE",

  setMyTaskFilterStatus: (status) =>
    set(() => ({
      myTaskFilterStatus: status,
    }))
}));