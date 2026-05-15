// src/hooks/tasks/useTaskMutation.ts

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { postRunbookTask,editTaskById } from "../../services/task";

// ✅ CREATE
export const useCreateTask = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: postRunbookTask,

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
    },
  });
};

// ✅ UPDATE
export const useUpdateTask = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      taskId,
      formData,
    }: {
      taskId: number;
      formData: FormData;
    }) => editTaskById(taskId, formData),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
    },
  });
};