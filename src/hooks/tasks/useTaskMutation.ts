// src/hooks/tasks/useTaskMutation.ts

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { postRunbookTask,editTaskById, deleteTaskById } from "../../services/task";
import { useRunbookStore } from "../../store/runbookStore";
//  CREATE
export const useCreateTask = (runbookId: number) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: postRunbookTask,

    onSuccess: () => {
      queryClient.refetchQueries({ queryKey: ["tasks",runbookId] });
    },
  });
};

//  UPDATE
export const useUpdateTask = (runbookId: number) => {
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
      queryClient.invalidateQueries({ queryKey: ["tasks", runbookId] });
    },
  });
};

//  DELETE
export const useDeleteTask = () => {
  const queryClient = useQueryClient();
  const runbookId = useRunbookStore((s) => s.runbookId);
  

  return useMutation({
    mutationFn: (taskId: number) => deleteTaskById(taskId),

    onSuccess: () => {
       queryClient.invalidateQueries({ queryKey: ["tasks", Number(runbookId)] });
      //queryClient.invalidateQueries({ queryKey: ["gates", runbookId] }); 
    },
    onError: (err) => {
    console.error(" delete failed", err);
  },
  });
};



