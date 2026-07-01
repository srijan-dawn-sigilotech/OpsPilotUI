import { Box, Button, Divider, Typography } from "@mui/material";
import {
  FormInputSelect,
  FormInputText,
} from "../../components/UI/InputFields";
import { useForm } from "react-hook-form";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import CommonFormModal from "../../components/UI/CommonFormModal";
import { useMemo, useState } from "react";
import { useRunbookStore } from "../../store/runbookStore";
import { useSimulationStore } from "../../store/simulateStore";
import {
  useCreateGate,
  useDeleteGate,
  useUpdateGate,
} from "../../hooks/gates/useGateMutation";
import { RUNBOOK_STATUS } from "../../constants/constants";
import { useGates } from "../../hooks/gates/useGates";
import { useParams } from "react-router-dom";
import theme from "../../theme/Theme";

type RunbookAddGateFormProp = {
  onClose: () => void;
  stageId: number;
  IsEdit: boolean;
  runbookStatus?: string;
  hasBlockedTask?: boolean;
  GateDetails?: {
    gateId?: number;
    gateName?: string;
    decisionMaker?: string;
    assignedToId: number | null;
    simStatus?: string;
    stageId?: number;
  };
};

export default function RunbookAddGateForm({
  onClose,
  stageId,
  IsEdit,
  runbookStatus,
  hasBlockedTask,
  GateDetails,
}: RunbookAddGateFormProp) {
  const { id } = useParams<{ id: string }>();
  const { refetch: onGateAdded } = useGates(Number(id));
  const { mutateAsync: onPostGate } = useCreateGate();
  const { mutateAsync: onPutGate } = useUpdateGate();
  const { mutateAsync: onDeleteGate } = useDeleteGate();

  const { handleSubmit, control } = useForm({
    values: {
      gateId: GateDetails?.gateId,
      Name: GateDetails?.gateName || "",
      decisionMaker: GateDetails?.decisionMaker || "",
      assignedTo: GateDetails?.assignedToId || null,
    },
  });
  const { users, commander } = useRunbookStore();
  const { isStartSimulate } = useSimulationStore();

  const assignedToMenu = useMemo(
    () =>
      commander?.map((user: any) => ({
        label: user.username,
        value: String(user.userId),
      })) || [],
    [users],
  );

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const onSubmitHandler = async (data: any) => {
    try {
      const payload: any = {
        gateName: data.Name,
        decisionMaker: data.decisionMaker,
        stageId: stageId,
        assignedToId: data.assignedTo,
      };

      if (IsEdit && GateDetails?.gateId) {
        const editPayload: any = {
          gateName: data.Name || "",
          decisionMaker: data.decisionMaker || "",
          stageId: Number(stageId),
          assignedToId: data.assignedTo ?? null,
          gateStatus: "LOCKED",
        };
        const success = await onPutGate?.({
          gateId: GateDetails.gateId,
          payload: editPayload,
        });
        if (success) {
          onGateAdded();
          onClose();
        }
      } else {
        const success = await onPostGate?.(payload);
        if (success) {
          onGateAdded();
          onClose();
        }
      }
    } catch (error) {
      console.error(error);
    }
  };

  const handleDeleteConfirm = async () => {
    try {
      if (GateDetails?.gateId) {
        const success = await onDeleteGate?.(Number(GateDetails.gateId));
        onGateAdded();
        setIsDeleteModalOpen(false);
        if (success) {
          onClose();
        }
      }
    } catch (error) {
      console.error("Failed to delete stage:", error);
    }
  };

  const disabledStatus = ["READY", "UPCOMING", "ACTIVE", "COMPLETED"];
  const isDisabled = runbookStatus
    ? disabledStatus.includes(runbookStatus)
    : false;

  return (
    <Box sx={{ p: 0 }}>
      <Box sx={{ p: 0 }}>
        <Typography sx={{ fontWeight: "bold", p: 1, pl: 3, pt: 2 }}>
          {IsEdit ? "Edit Gate" : "Add Gate"}
        </Typography>
        <Divider sx={{ my: 2 }} />
        <form onSubmit={handleSubmit((data: any) => onSubmitHandler(data))}>
          <Box
            sx={{
              paddingLeft: 2,
              paddingRight: 2,
              display: "block",
              gap: 20,
            }}
          >
            <FormInputText
              control={control}
              name="Name"
              type="text"
              label="Name"
              noColon
              placeholder="Enter step name"
              rules={{ required: "Please enter step name" }}
              required
              disabled={isDisabled}
            />

            <FormInputText
              control={control}
              name="decisionMaker"
              type="text"
              label="Decision maker (role)"
              noColon
              placeholder="Enter decision maker"
              disabled={isDisabled}
            />
            {isDisabled ? (
              <FormInputSelect
                control={control}
                name="assignedTo"
                label="Assigned To"
                noColon
                menus={assignedToMenu}
                disabled={
                  //  RUNBOOK_STATUS.ACTIVE===runbookStatus ? !hasBlockedTask : 
                  isStartSimulate ||
                  (runbookStatus !== RUNBOOK_STATUS.READY &&
                    runbookStatus !== RUNBOOK_STATUS.ACTIVE)
                }
              />
            ) : null}

            {/* RUNBOOK_STATUS.ACTIVE===runbookStatus?  hasBlockedTask : */}
          </Box>

          <Box>
            <Box
              sx={{
                position: "fixed",
                bottom: 0,
                borderTop: 0,
                boxShadow: "inset 0px 10px 15px -10px rgba(0,0,0,0.1)",
                height: "10%",
                width: {
                  xs: "100vw",
                  sm: 400,
                },
                visibility:
                  isDisabled && isStartSimulate === true ? "hidden" : "visible",
                p: 2,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                bgcolor: "white",
              }}
            >
              {IsEdit ? (
                <Button
                  variant="outlined"
                  color="error"
                  startIcon={<DeleteOutlineIcon />}
                  onClick={() => setIsDeleteModalOpen(true)}
                  sx={{
                    visibility:
                      runbookStatus === RUNBOOK_STATUS.READY ||
                      runbookStatus === RUNBOOK_STATUS.ACTIVE
                        ? "hidden"
                        : "visible",
                    textTransform: "none",
                    borderColor: theme.palette.runbookStatuses.reject.bg,
                    color: theme.palette.runbookStatuses.reject.main,
                    p: 0.5,
                  }}
                >
                  Delete
                </Button>
              ) : (
                <Button disabled></Button>
              )}

              <Box sx={{ display: "flex", gap: 1 }}>
                <Button
                  onClick={(e) => {
                    (e.currentTarget as HTMLButtonElement).blur();
                    onClose();
                  }}
                  sx={{ textTransform: "none", color: "black", p: 0.5 }}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="contained"
                  sx={{ textTransform: "none", borderRadius: 2, p: 0.5 }}
                >
                  Save
                </Button>
              </Box>
            </Box>
          </Box>
        </form>

        <CommonFormModal
          open={isDeleteModalOpen}
          title="Delete Gate"
          onClose={() => setIsDeleteModalOpen(false)}
          onSubmit={() => handleDeleteConfirm()}
          width={450}
          okText="Delete"
        >
          <Typography>
            Are you sure you want to delete the gate{" "}
            <strong>"{GateDetails?.gateName}"</strong>?
          </Typography>
        </CommonFormModal>
      </Box>
    </Box>
  );
}
