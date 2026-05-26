import { useMutation, useQueryClient } from "@tanstack/react-query";
import { postRunbookStage, editStageById, deleteStageById } from "../../services/stage";
import { useRunbookStore } from "../../store/runbookStore";

type RunbookStatus = "ACTIVE" | "COMPLETED" | "DRAFT" | "READY" | "UPCOMING";
interface StageStatusInterface {
  statusId: number;
  statusName: RunbookStatus;
}
interface Stages {
  createdAt: string;
  createdById: number;
  deletedAt: null;
  isDeleted: boolean;
  modifiedAt: string;
  modifiedById: null;
  runbookId: number;
  simStatus: string;
  stageDescription: string;
  stageId: number;
  stageName: string;
  stageStatus: StageStatusInterface;
  stageStatusId: number;
}

export interface CreateStagePayload {
  stageName: string;
  description: string;
  runbookId: number | null;
}

export interface UpdateStagePayload extends CreateStagePayload {}

//  CREATE
export const useCreateStage = () => {
  const queryClient = useQueryClient();
  const runbookId = useRunbookStore((s) => s.runbookId);
  const setSnack = useRunbookStore((s) => s.setSnack);

  return useMutation({
    mutationFn: postRunbookStage,

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["stages", Number(runbookId)] });

      setSnack("Stage created successfully!", true);
    },

    onError: () => {
      setSnack("Failed to create stage", false);
    },
  });
};

//  UPDATE
export const useUpdateStage = () => {
  const queryClient = useQueryClient();
  const runbookId = useRunbookStore((s) => s.runbookId);
  const setSnack = useRunbookStore((s) => s.setSnack);

  return useMutation({
    mutationFn: ({
      stageId,
      payload,
    }: {
      stageId: number;
      payload: UpdateStagePayload;
    }) => editStageById(stageId, payload),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["stages", Number(runbookId)] });

      setSnack("Stage Updated successfully!", true);
    },

    onError: () => {
      setSnack("Failed to Update stage", false);
    },
  });
};

//  DELETE
export const useDeleteStage = () => {
  const queryClient = useQueryClient();
  const runbookId = useRunbookStore((s) => s.runbookId);
  const setSnack = useRunbookStore((s) => s.setSnack);

  return useMutation({
    mutationFn: (stageId: number) => deleteStageById(stageId),

    onSuccess: () => {
      const id = Number(runbookId);

      queryClient.invalidateQueries({ queryKey: ["stages", id] });
      queryClient.invalidateQueries({ queryKey: ["tasks", id] });
      queryClient.invalidateQueries({ queryKey: ["gates", id] });

      setSnack("Stage deleted successfully!", true);
    },

    onError: () => {
      setSnack("Failed to delete stage", false);
    },
  });
};
