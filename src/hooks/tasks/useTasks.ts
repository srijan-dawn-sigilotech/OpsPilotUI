import { useQuery } from "@tanstack/react-query";
import { getAllTask,getTaskDetailsById } from "../../services/task";

export const useTasks = (runbookId: number) => {
  return useQuery({
    queryKey: ["tasks", runbookId],
    queryFn: async () => {
      const res = await getAllTask(runbookId);
      return res.data;
    },
    enabled: !!runbookId,
  });
};

export const useTaskDetailsById = (taskId: string | number) => {
  return useQuery({
    queryKey: ["task", taskId],
    queryFn: async () => {
      const res = await getTaskDetailsById(taskId);
      return res.data;
    },
    enabled: !!taskId,
  });
};

