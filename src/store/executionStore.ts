import { create } from "zustand";
export interface CompleteTaskPayload {
  taskStatus: string;
  taskId: number;
  feedbackOutput: string;
  attachmentOutput?: string;
}
export interface CompleteGatePayload {
  status: string;
  gateId: number;
}
interface ExecutionStore {
  executionSnack: { open: boolean; message: string; isSuccess: boolean };
  setExecutionSnack: (message: string, isSuccess: boolean) => void;
  closeExecutionSnack: () => void;
}
export const useExecutionStore = create<ExecutionStore>((set, _get) => ({
  executionSnack: { open: false, message: "", isSuccess: true },

  setExecutionSnack: (message: string, isSuccess: boolean) =>
    set({ executionSnack: { open: true, message, isSuccess } }),

  closeExecutionSnack: () =>
    set((state) => ({
      executionSnack: { ...state.executionSnack, open: false },
    })),
 

  

}));
