import { useQuery } from "@tanstack/react-query"
import { getAllTask } from "../../services/task"

export const useTasks = (runbookId: number) => {
  return useQuery({
    queryKey: ["tasks", runbookId],
    queryFn: () => {
      
      return getAllTask(runbookId);
    },
    enabled: !!runbookId,
  });
};