import { useQuery } from "@tanstack/react-query";
import { getAllTask } from "../../services/task";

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
