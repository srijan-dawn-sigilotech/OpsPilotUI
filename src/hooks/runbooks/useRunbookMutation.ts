import { useMutation, useQueryClient } from "@tanstack/react-query";
import { editRunbookById, scheduleUpcomingRunbook ,createRunbookTemplate as createRunbookTemplateAPI} from "../../services/runbook";

import { deleteRunbookById } from "../../services/runbook";

type RunbookStatus = "ACTIVE" | "COMPLETED" | "DRAFT" | "READY" | "UPCOMING";
interface UpdateRunbookPayload {
  runbookStatus: RunbookStatus;
  runbookName: string;
  description: string;
}

export const useUpdateRunbook = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      runbookId,
      payload,
    }: {
      runbookId: number;
      payload: UpdateRunbookPayload;
    }) => editRunbookById(runbookId, payload),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["runbook", variables.runbookId],
      });

      queryClient.invalidateQueries({
        queryKey: ["runbooks"],
      });
    },
  });
};


export const useDeleteRunbook = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (runbookId: number) => deleteRunbookById(runbookId),

    onSuccess: () => {
      queryClient.invalidateQueries({queryKey: ["runbooks"],});
    },
  });
};


export const useScheduleRunbook = () => {
  return useMutation({
    mutationFn: (payload: any) => scheduleUpcomingRunbook(payload),
  });
};

export const useCreateRunbookTemplate = () => {
  return useMutation({
    mutationFn: async (runbookId: number) => {
      return await createRunbookTemplateAPI(runbookId);
    },
  });}