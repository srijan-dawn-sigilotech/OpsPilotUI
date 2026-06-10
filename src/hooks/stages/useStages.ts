import { useQuery } from "@tanstack/react-query";
import { getAllStage } from "../../services/stage";

export const useStages = (runbookId?: number) => {
  return useQuery({
    queryKey: ["stages", runbookId],
    queryFn: async () => {
      const res = await getAllStage(runbookId!);
      return res.data;
    },
    enabled: !!runbookId, 
  });
};