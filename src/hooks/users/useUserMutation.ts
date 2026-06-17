import { useMutation, useQueryClient } from "@tanstack/react-query";
import { multipleUserAssign } from "../../services/task";
import { editUserDetails } from "../../services/user";
import type { EditUserDetailsPayload } from "../../services/user";

export const useMultipleUserAssign = () => {
  return useMutation({
    mutationFn: async (taskId: number) => {
      if (!taskId) throw new Error("Invalid taskId");
      return multipleUserAssign(taskId);
    },
  });
};

export const useEditUserDetails = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: EditUserDetailsPayload) => {
      if (!data.username && !data.phoneNumber) {
        throw new Error("At least one field (username or phoneNumber) must be provided");
      }
      return editUserDetails(data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
  });
};