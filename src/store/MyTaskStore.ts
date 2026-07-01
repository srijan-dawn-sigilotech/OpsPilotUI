import { create } from "zustand";
type RunbookStatus = "ACTIVE" | "COMPLETED" | any;

type MyTaskState = {
  runbookDetails: any;
  setRunbookDetails: (data: any) => void;
  clearRunbookDetails: () => void;
  myTaskFilterStatus: RunbookStatus;
  setMyTaskFilterStatus: (status: RunbookStatus) => void;

    // Runbook present store status
  presentRunbookStatus: "ACTIVE" | "PAUSED" | "BLOCKED" | "REJECTED" | "OK";
  setPresentRunbookStatus: (
    status: "ACTIVE" | "PAUSED" | "BLOCKED" | "REJECTED" | "OK"
  ) => void;
};

export const useMyTaskStore = create<MyTaskState>((set) => ({
  runbookDetails: null,
  setRunbookDetails: (data) => set({ runbookDetails: data }),
  clearRunbookDetails: () => set({ runbookDetails: null }),
  myTaskFilterStatus: "ACTIVE",

    // Runbook present status store
  presentRunbookStatus: "OK",

  setPresentRunbookStatus: (status) =>
    set({ presentRunbookStatus: status }),
  // -----------------------------------
  setMyTaskFilterStatus: (status) =>
    set(() => ({
      myTaskFilterStatus: status,
    })),
}));
