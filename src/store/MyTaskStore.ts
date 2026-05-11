import { create } from "zustand";

type MyTaskState = {
  runbookDetails: any;
  setRunbookDetails: (data: any) => void;
  clearRunbookDetails: () => void;
};

export const MyTaskStore = create<MyTaskState>((set) => ({
  runbookDetails: null,
  setRunbookDetails: (data) => set({ runbookDetails: data }),
  clearRunbookDetails: () => set({ runbookDetails: null }),
}));