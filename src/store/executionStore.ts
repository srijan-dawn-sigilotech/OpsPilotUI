import { create } from "zustand";
import {
  completeGate,
  completeTask,
  executionStart,
  executionStop,
  pauseResumeRunbook,
  startTask,
} from "../services/execution";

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

  //executionStart: (runbookId: number) => Promise<boolean>;
  executionStop: (runbookId: number) => Promise<boolean>;
  startTask: (taskId: number) => Promise<boolean>;
  //completeTask: (payload: CompleteTaskPayload) => Promise<boolean>;
  completeGate: (payload: CompleteGatePayload) => Promise<boolean>;
  // toggleRunbookPause: (runbookId: number, isPause: boolean) => Promise<boolean>;
}
export const useExecutionStore = create<ExecutionStore>((set, get) => ({
  executionSnack: { open: false, message: "", isSuccess: true },

  setExecutionSnack: (message: string, isSuccess: boolean) =>
    set({ executionSnack: { open: true, message, isSuccess } }),

  closeExecutionSnack: () =>
    set((state) => ({
      executionSnack: { ...state.executionSnack, open: false },
    })),
 

  // executionStart: async (runbookId: number) => {
  //   try {
  //     await executionStart(runbookId);
  //     get().setExecutionSnack("Execution Started successfully!", true);
  //     return true;
  //   } catch (error) {
  //     console.error(error);
  //     get().setExecutionSnack("Failed to start Execution", false);
  //     return false;
  //   }
  // },

  executionStop: async (taskId: number) => {
    try {
      await executionStop(taskId);
      get().setExecutionSnack("Execution Stopped successfully!", true);
      return true;
    } catch (error) {
      console.error(error);
      get().setExecutionSnack("Failed to stop Execution", false);
      return false;
    }
  },

  startTask: async (taskId: number) => {
    try {
      await startTask(taskId);
      get().setExecutionSnack("The task is started", true);
      return true;
    } catch (error) {
      console.error(error);
      get().setExecutionSnack("Failed to start task", false);
      return false;
    }
  },
  // completeTask: async (payload: CompleteTaskPayload) => {
  //   try {
  //     await completeTask(payload);
  //     get().setExecutionSnack("Task completed successfully!", true);
  //     return true;
  //   } catch (error) {
  //     console.error(error);
  //     get().setExecutionSnack("Failed to complete task", false);
  //     return false;
  //   }
  // },
   completeGate: async (payload: CompleteGatePayload) => {
    try {
      await completeGate(payload);
      get().setExecutionSnack("Task completed successfully!", true);
      return true;
    } catch (error) {
      console.error(error);
      get().setExecutionSnack("Failed to complete task", false);
      return false;
    }
  },
//  toggleRunbookPause: async (runbookId: number, isPause: boolean) => {
//   try {
//     await pauseResumeRunbook(runbookId);
//     const message = isPause ? "Runbook resumed successfully!" : "Runbook paused successfully!";
//     get().setExecutionSnack(message, true);
//     return true;
//   } catch (error) {
//     console.error(error);
//     const errorMessage = isPause ? "Failed to pause runbook" : "Failed to resume runbook";
//     get().setExecutionSnack(errorMessage, false);
//     return false;
//   }
// }
}));
