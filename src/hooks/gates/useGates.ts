import { useQuery } from "@tanstack/react-query";
import { getAllGates } from "../../services/gate";

export const useGates = (runbookId?: number) => {
  return useQuery({
    queryKey: ["gates", runbookId],
    queryFn: async () => {
      const res = await getAllGates(runbookId!);
      return res.data;
    },
    enabled: !!runbookId, 
  });
};
