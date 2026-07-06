import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  completeGate,
  executionActiveTaskByID,
  executionStop,
  startTask,
} from "../../services/execution";

export interface CompleteGatePayload {
  status: string;
  gateId: number;
}
export const useExecutionStop = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (taskId: number) => executionStop(taskId),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
      queryClient.invalidateQueries({ queryKey: ["runbook"] });
    },
  });
};

export const useStartTask = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (taskId: number) => startTask(taskId),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
    },
  });
};

export const useCompleteGate = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CompleteGatePayload) => completeGate(payload),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["gates"] });
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
    },
  });
};
export const useActivateTask = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (taskId: number) => executionActiveTaskByID(taskId),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
      queryClient.invalidateQueries({ queryKey: ["gates"] });
      queryClient.invalidateQueries({ queryKey: ["runbook"] }); 
    },
    onError: (error) => {
      console.error("Failed to activate task:", error);
    },
  });
};