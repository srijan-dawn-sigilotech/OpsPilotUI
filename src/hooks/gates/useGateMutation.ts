import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRunbookStore } from "../../store/runbookStore";
import { deleteGateById, editGateById, postRunbookGate } from "../../services/gate";

interface Gates {
  approved: boolean;
  assignedToId: null;
  createdAt: string;
  createdById: number;
  decisionMaker: string;
  deletedAt: null;
  gateId: number;
  gateName: string;
  gateStatus: string;
  isDeleted: boolean;
  modifiedAt: string;
  modifiedById: null;
  runbookId: number;
  simStatus: string;
  stageId: number;
}
interface CreateGatePayload {
  gateName: string;
  decisionMaker: string;
  stageId: number;
}

interface UpdateGatePayload extends CreateGatePayload {
  assignedToId: number;
  gateStatus: "LOCKED" | "ACTIVE" | "APPROVED" | "REJECTED" | string;
}

export const useCreateGate = () => {
  const queryClient = useQueryClient();
  const runbookId = useRunbookStore((s) => s.runbookId);
  const setSnack = useRunbookStore((s) => s.setSnack);

  return useMutation({
    mutationFn: postRunbookGate,

    onSuccess: () => {
      const id = Number(runbookId);

      queryClient.invalidateQueries({ queryKey: ["gates", id] });
      queryClient.invalidateQueries({ queryKey: ["tasks", id] });

      setSnack("Gate created successfully!", true);
    },

    onError: () => {
      setSnack("Failed to create gate", false);
    },
  });
};
export const useUpdateGate = () => {
  const queryClient = useQueryClient();
  const runbookId = useRunbookStore((s) => s.runbookId);
  const setSnack = useRunbookStore((s) => s.setSnack);

  return useMutation({
    mutationFn: ({
      gateId,
      payload,
    }: {
      gateId: number;
      payload: UpdateGatePayload;
    }) => editGateById(gateId, payload),

    onSuccess: () => {
      const id = Number(runbookId);

      queryClient.invalidateQueries({ queryKey: ["gates", id] });
      queryClient.invalidateQueries({ queryKey: ["tasks", id] });

      setSnack("Gate updated successfully!", true);
    },

    onError: () => {
      setSnack("Failed to update gate!", false);
    },
  });
};
export const useDeleteGate = () => {
  const queryClient = useQueryClient();
  const runbookId = useRunbookStore((s) => s.runbookId);
  const setSnack = useRunbookStore((s) => s.setSnack);

  return useMutation({
    mutationFn: (gateId: number) => deleteGateById(gateId),

    onSuccess: () => {
      const id = Number(runbookId);

      queryClient.invalidateQueries({ queryKey: ["gates", id] });
      queryClient.invalidateQueries({ queryKey: ["tasks", id] });

      setSnack("Gate deleted successfully!", true);
    },

    onError: () => {
      setSnack("Failed to delete gate", false);
    },
  });
};