import { useMutation } from "@tanstack/react-query";
import { multipleUserAssign } from "../../services/task";

export const useMultipleUserAssign = () => {
  return useMutation({
    mutationFn: async (taskId: number) => {
      if (!taskId) throw new Error("Invalid taskId");
      return multipleUserAssign(taskId);
    },
  });
};