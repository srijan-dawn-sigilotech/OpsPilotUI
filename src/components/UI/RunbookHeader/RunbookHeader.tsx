import { Box, Typography, Stack, Tooltip, Alert } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { FormButton } from "../InputFields";
import { RunbookStatus } from "../runbookDataCards/RunbookStatus";
import { publishRunbook, getRunbookTemplates } from "../../../services/runbook";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useEffect, useMemo, useState } from "react";
import { startSimulation, stopSimulation } from "../../../services/simulation";
import NotificationAppSnackbar from "../NotificationAppSnackbar";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import CancelIcon from "@mui/icons-material/Cancel";
import { useSimulationStore } from "../../../store/simulateStore";
import { useRunbookStore } from "../../../store/runbookStore";
import MobileActionMenu from "../runbookDataCards/MobileActionMenu";
import { useExecutionStore } from "../../../store/executionStore";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import CreateRunbook from "../../../pages/myRunbook/CreateRunbookForm";
import { RUNBOOK_STATUS } from "../../../constants/constants";
import { useRunbookActions } from "./useRunbookActions";
import { ScheduleRunbookModal } from "./modals/ScheduleRunbookModal";
import { StopSimulationModal } from "./modals/StopSimulationModal";
import { BackToDraftModal } from "./modals/BackToDraftModal";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import { DeleteRunbookModal } from "./modals/DeleteRunbookModal";
import CommonFormModal from "../CommonFormModal";
import {
  executionStart,
  pauseResumeRunbook,
} from "../../../services/execution";
import HistoryIcon from "@mui/icons-material/History";
import RunbookDrawer from "../RunbookDrawer";
import ActivitylogDrawer from "./modals/ActivityLogDrawer";
import { getActivitylog } from "../../../services/activitylog";
import { useTasks } from "../../../hooks/tasks/useTasks";
import {
  useCreateRunbookTemplate,
  useDeleteRunbook,
  useScheduleRunbook,
  useUpdateRunbook,
} from "../../../hooks/runbooks/useRunbookMutation";
import { useExecutionStop } from "../../../hooks/executions/useExecutionMutation";
import theme from "../../../theme/Theme";
import { useGates } from "../../../hooks/gates/useGates";

type RunbookHeaderProps = {
  runbookId: string | undefined;
  runbookData?: any;
  title: string;
  status: string;
  presentRunbookStatus?: string;
  description?: string;
  isSimulation?: boolean;
  isSimulating?: boolean;
  isMyTaskView?: boolean;
  onBack: () => void;
  scheduleRunbook?: (payload: any) => void;
};
export interface Runbook {
  createdAt: string;
  createdById: number;
  deletedAt: string | null;
  endDate: string | null;
  executionPaused: boolean;
  isDeleted: boolean;
  isSimulating: boolean;
  modifiedAt: string;
  modifiedById: number;
  runbookDescription: string;
  runbookId: number;
  runbookName: string;
  runbookStatusId: number;
  startDate: string | null;
}

export const RunbookHeader = ({
  runbookId,
  runbookData,
  status,
  description,
  onBack,
  isMyTaskView,
  isSimulating,
  presentRunbookStatus,
}: RunbookHeaderProps) => {
  const { control, handleSubmit } = useForm({
    defaultValues: {
      scheduleDate: null,
    },
  });
  const {
    control: editControl,
    handleSubmit: handleEditSubmit,
    reset: resetEdit,
  } = useForm({
    defaultValues: {
      runbookName: "",
      runbookDescription: "",
    },
  });
  const location = useLocation();
  const isRunbookPage = location.pathname.includes("/myrunbook");
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [startSimulate, setStartSimulate] = useState(Boolean(isSimulating));
  const [showConfirmStop, setShowConfirmStop] = useState(false);
  const [activeRunbook, setActiveRunbook] = useState(false);
  const [openTemplateDeleteModal, setOpenTemplateDeleteModal] = useState(false);
  const { isStartSimulate, setIsStartSimulate, resetStartSimulate } =
    useSimulationStore();
  const [openRunbookDeleteModal, setOpenRunbookDeleteModal] = useState(false);
  const { refetch: fetchTasks } = useTasks(Number(runbookId));
  const { refetch: fetchGates } = useGates(Number(runbookId));
  const [searchParams] = useSearchParams();
  const isSimulation = searchParams.get("simulate") === "true";
  const { closeExecutionSnack } = useExecutionStore();
  const { mutateAsync: executionStop } = useExecutionStop();
  const { mutateAsync: scheduleRunbook } = useScheduleRunbook();
  const runbookDataStore = useRunbookStore((s) => s.runbookData);
  const [isRunbookTemplate, setIsRunbookTemplate] = useState(false);
  const [activityLogs, setActivityLogs] = useState<any[]>([]);
  const [activityDrawerOpen, setActivityDrawerOpen] = useState(false);
  const { fetchRunbookDetails, fetchCounts, setSelectedFilterStatus } =
    useRunbookStore();

  const { mutateAsync: updateRunbook } = useUpdateRunbook();
  const { mutateAsync: deleteRunbook } = useDeleteRunbook();
  const { mutateAsync: createRunbookTemplate } = useCreateRunbookTemplate();
  const [isPaused, setIsPaused] = useState(
    Boolean(runbookData?.executionPaused),
  );
  const [snack, setSnack] = useState({
    open: false,
    message: "",
    isSuccess: false,
  });
  const [executionSnack, setExecutionSnack] = useState({
    open: false,
    message: "",
    isSuccess: false,
  });

  const computedStatus = useMemo(() => {
    
    if (isPaused) return "PAUSED";

    if (status === RUNBOOK_STATUS.READY) {
      return isStartSimulate ? "Simulate" : "READY";
    }

    if (isSimulation) return "Simulate";

    if (status === RUNBOOK_STATUS.ACTIVE) {
      return presentRunbookStatus === "OK"
        ? "ACTIVE"
        : (presentRunbookStatus ?? "");
    }

    return status ?? "";
  }, [isPaused, isSimulation, status, presentRunbookStatus, isStartSimulate]);

  useEffect(() => {
    if (runbookId) {
      fetchRunbookDetails(Number(runbookId));
    }
    handleGetCompleteTemplate();
    fetchCounts();
    closeExecutionSnack();
  }, []);

  const handleSnackClose = () => setSnack((prev) => ({ ...prev, open: false }));
  const handleExecutionSnackClose = () =>
    setExecutionSnack((prev) => ({ ...prev, open: false }));
  const [openCreateManualModal, setOpenCreateManualModal] = useState(false);
  useEffect(() => {
    setIsStartSimulate(Boolean(isSimulating));
  }, [runbookId]);

  const handleGetActivityLogs = async () => {
    try {
      const res = await getActivitylog(Number(runbookId));
      setActivityLogs(res?.data || []);
    } catch (error) {
      console.error("Failed to fetch activity logs", error);
      setActivityLogs([]);
    }
  };
  const onSchedule = async (data: any) => {
    const formattedDate = data.scheduleDate.format("YYYY-MM-DD");
    const payload = {
      runbookId: runbookId,
      startDate: formattedDate,
    };
    try {
      await scheduleRunbook(payload);

      setSnack({
        open: true,
        message: "Runbook scheduled successfully!",
        isSuccess: true,
      });

      setOpen(false);
      setSelectedFilterStatus(RUNBOOK_STATUS.UPCOMING);
      navigate(-1);
    } catch (error: any) {
      console.error(error);

      const message =
        error?.response?.data?.message || "Failed to schedule runbook";

      setSnack({
        open: true,
        message,
        isSuccess: false,
      });
    }
  };

  const handlePause = async (runbookId: number, isPaused: boolean) => {
    if (!runbookId) return;
    try {
      await pauseResumeRunbook(runbookId);
      setIsPaused((prev: any) => !prev);
      setSnack({
        open: true,
        message: isPaused
          ? "Runbook resumed successfully!"
          : "Runbook paused successfully!",
        isSuccess: true,
      });
    } catch (error) {
      console.error(error);
      setSnack({
        open: true,
        message: "Failed!",
        isSuccess: false,
      });
    }
  };

  const handleGetCompleteTemplate = async () => {
    try {
      const res = await getRunbookTemplates();
      const targetRunbook = res.data.find(
        (runbook: Runbook) => runbook.runbookId === Number(runbookId),
      );
      setIsRunbookTemplate(!!targetRunbook);
    } catch (error) {
      console.error(error);
    }
  };

  const handleStatus = async (status: any) => {
    if (!runbookId) return;
    try {
      if (status === RUNBOOK_STATUS.DRAFT || status === RUNBOOK_STATUS.READY) {
        await publishRunbook(Number(runbookId));
        setSelectedFilterStatus(status);
        navigate(-1);
      }
      if (status === RUNBOOK_STATUS.ACTIVE) {
        await handleExecutionStart(runbookId);
        setSelectedFilterStatus(status);
      }
    } catch (error) {
      console.error("Failed to update status:", error);
    }
  };

  const handleStartSimulate = async (runbookId: number | string) => {
    try {
      const res = await startSimulation(runbookId);
      await Promise.all([
        fetchRunbookDetails(Number(runbookId)),
        fetchTasks(),
        fetchGates(),
      ]);
      setStartSimulate(true);
      setIsStartSimulate(true);
      setSnack({
        open: true,
        message: res?.data?.message || "Simulation started successfully!",
        isSuccess: true,
      });
    } catch (error: any) {
      console.error(error);
      const errorMessage =
        error?.response?.data?.message ||
        error?.message ||
        "Failed to start simulation";

      setSnack({
        open: true,
        message: errorMessage,
        isSuccess: false,
      });
    }
  };

  const handleExecutionStart = async (runbookId: number | string) => {
    try {
      await stopSimulation(runbookId);
      await executionStart(Number(runbookId));
      setExecutionSnack({
        open: true,
        message: "Execution started successfully!",
        isSuccess: true,
      });
      navigate(-1);
    } catch (error: any) {
      console.error(error);
      const errorMessage =
        error?.response?.data?.message ||
        error?.message ||
        "Failed to start execution";

      setExecutionSnack({
        open: true,
        message: errorMessage,
        isSuccess: false,
      });
    }
  };
  const handleExecutionStop = async (runbookId: number | string) => {
    try {
      await executionStop(Number(runbookId));

      setSnack({
        open: true,
        message: "Execution stopped successfully!",
        isSuccess: true,
      });

      navigate(-1);
    } catch (error: any) {
      console.error(error);

      setSnack({
        open: true,
        message:
          error?.response?.data?.message ||
          "Failed to stop execution. Please try again.",
        isSuccess: false,
      });
    }
  };

  const handleStopSimulate = async (runbookId: number | string) => {
    try {
      await stopSimulation(runbookId);
      await Promise.all([
        fetchRunbookDetails(Number(runbookId)),
        fetchTasks(),
        fetchGates(),
      ]);
      setStartSimulate(false);
      resetStartSimulate();
      setSnack({
        open: true,
        message: "Simulation stopped successfully!",
        isSuccess: true,
      });
    } catch (error: any) {
      console.error("Error stopping simulation:", error);

      setSnack({
        open: true,
        message:
          error?.response?.data?.message ||
          "Failed to stop simulation. Please try again.",
        isSuccess: false,
      });
    }
  };
  const onUpdateRunbook = async (runbookId: number, data: any) => {
    try {
      if (!runbookId) return;
      const payload = {
        runbookName: data.runbookName,
        description: data.runbookDescription,
        runbookStatus: RUNBOOK_STATUS.DRAFT,
      };
      const success = await updateRunbook({ runbookId, payload });
      if (success) {
        setOpenCreateManualModal(false);
        await fetchRunbookDetails(Number(runbookId));
        await fetchCounts();
      }
    } catch (error) {
      console.error("Update failed", error);
    }
  };

  const handleDeleteRunbook = async (runbookId: number) => {
    try {
      await deleteRunbook(Number(runbookId));
      fetchRunbookDetails(Number(runbookId));
      fetchCounts();
    } catch (error) {
      console.error("Delete failed", error);
    }
  };
  const createRunbookTemplateHandler = async (id: number): Promise<void> => {
    await createRunbookTemplate(id);
    fetchRunbookDetails(Number(runbookId));
    fetchCounts();
  };

  const handleDeleteTemplateConfirm = async () => {
    if (!runbookId) return;

    await createRunbookTemplateHandler(Number(runbookId));
    setOpenTemplateDeleteModal(false);
    navigate(-1);
  };

  const actions = useRunbookActions({
    status,
    startSimulate: Boolean(startSimulate),
    isMyTaskView,
    isPaused: Boolean(isPaused),
    runbookId: Number(runbookId),
    isRunbookTemplate,
    handleStartSimulate,
    handleStopSimulate,
    handleStatus,
    handlePause,
    handleExecutionStop,
    createRunbookTemplate: createRunbookTemplateHandler,
    setShowConfirmStop,
    setOpen,
    setActiveRunbook,
    setOpenTemplateDeleteModal,
  });

  return (
    <Box
      sx={{
        width: "100%",
        px: 5,
        py: 2,
        bgcolor: "transparent",
      }}
    >
      {isPaused && isMyTaskView ? (
        <Alert severity="warning" sx={{ mb: 2, border: 1 }}>
          Runbook is currently paused
        </Alert>
      ) : null}

      <FormButton
        onClick={onBack}
        label="Back to overview"
        startIcon={<ArrowBackIcon fontSize="small" />}
        sx={{
          color: "text.secondary",
          mb: 1,
          p: 1,
          minWidth: 0,
          fontSize: "0.75rem",
        }}
      />

      {/* Main Container for Side-by-Side layout */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
        }}
      >
        {/* LEFT BOX: Title, Version, Progress, Issues */}
        <Box sx={{ width: { xs: "80%", lg: "50%" } }}>
          <Stack
            direction="row"
            alignItems="center"
            spacing={1}
            flexWrap="wrap"
            sx={{
              mb: 1.5,
              width: "100%",
              rowGap: 1,
            }}
          >
            <Typography
              variant="h5"
              sx={{
                fontWeight: 700,
                color: theme.palette.secondary.dark,
                fontSize: {
                  xs: "1rem",
                  sm: "1.15rem",
                  md: "1.35rem",
                  lg: "1.5rem",
                },
                lineHeight: 1.3,
                overflowWrap: "break-word",
              }}
            >
              {runbookDataStore?.runbookName}
            </Typography>

            <RunbookStatus status={computedStatus} />

            {status === RUNBOOK_STATUS.DRAFT ? (
              <Box
                sx={{
                  border: 1,
                  borderColor: theme.palette.secondary.main,
                  borderRadius: 2,
                  padding: "5px",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    borderColor: theme.palette.primary.main,
                    backgroundColor: theme.palette.secondary.contrastText,
                    "& .MuiSvgIcon-root": {
                      color: theme.palette.primary.main,
                    },
                  },
                }}
                onClick={() => setOpenCreateManualModal(true)}
              >
                <EditOutlinedIcon
                  sx={{ fontSize: 18, color: theme.palette.secondary.main }}
                />
              </Box>
            ) : null}

            {status === RUNBOOK_STATUS.DRAFT ? (
              <Box
                sx={{
                  border: 1,
                  borderColor: theme.palette.secondary.main,
                  borderRadius: 2,
                  padding: "5px",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    borderColor: theme.palette.primary.main,
                    backgroundColor: theme.palette.secondary.contrastText,
                    "& .MuiSvgIcon-root": {
                      color: theme.palette.primary.main,
                    },
                  },
                }}
                onClick={() => setOpenRunbookDeleteModal(true)}
              >
                <DeleteOutlineIcon
                  sx={{
                    fontSize: 18,
                    color: theme.palette.runbookStatuses.blocked.main,
                  }}
                />
              </Box>
            ) : null}

            {isRunbookPage && (
              <Box
                sx={{
                  border: 1,
                  borderColor: theme.palette.secondary.main,
                  borderRadius: 2,
                  padding: "5px",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    borderColor: theme.palette.primary.main,
                    backgroundColor: theme.palette.secondary.contrastText,
                    "& .MuiSvgIcon-root": {
                      color: theme.palette.primary.main,
                    },
                  },
                }}
                onClick={() => {
                  setActivityDrawerOpen(true);
                  handleGetActivityLogs();
                }}
              >
                <HistoryIcon
                  sx={{ fontSize: 18, color: theme.palette.secondary.main }}
                />
              </Box>
            )}
          </Stack>

          <Stack
            direction="row"
            spacing={3}
            alignItems="center"
            sx={{ color: theme.palette.secondary.main }}
          >
            {/* <RunbookProgressBar /> */}
            <Box>{runbookDataStore?.runbookDescription}</Box>
          </Stack>
        </Box>

        <Box sx={{ display: "flex", gap: 1, border: 0 }}>
          <Box sx={{ display: { xs: "flex", sm: "flex", lg: "none" } }}>
            <Box>
              {isMyTaskView ? null : (
                <MobileActionMenu
                  actions={actions
                    .filter((action) => action.show)
                    .map((action) => ({
                      label: action.label,
                      onClick: action.onClick,
                      icon: action.icon,
                      sx: action.sx,
                    }))}
                />
              )}
            </Box>
          </Box>
          <Box sx={{ display: { xs: "none", lg: "flex" } }}>
            <Box sx={{ display: "flex", gap: 1 }}>
              {actions
                .filter((action) => action.show)
                .map((action) => (
                  <Tooltip key={action.label} title={action.label}>
                    <FormButton
                      variant="outlined"
                      startIcon={action.icon}
                      onClick={action.onClick}
                      label={action.label}
                      sx={action.sx}
                    />
                  </Tooltip>
                ))}
            </Box>
          </Box>

          <ScheduleRunbookModal
            open={open}
            onClose={() => setOpen(false)}
            runbookId={Number(runbookId)}
            control={control}
            handleSubmit={handleSubmit}
            onSubmit={onSchedule}
          />
          <StopSimulationModal
            open={activeRunbook}
            onClose={() => setActiveRunbook(false)}
            onConfirm={() => {
              handleStatus("ACTIVE");
              handleStopSimulate(Number(runbookId));
            }}
          />
          <BackToDraftModal
            open={showConfirmStop}
            onClose={() => setShowConfirmStop(false)}
            onConfirm={() => {
              handleStatus(RUNBOOK_STATUS.DRAFT);
              stopSimulation(Number(runbookId));
              setShowConfirmStop(false);
            }}
          />
          <DeleteRunbookModal
            open={openRunbookDeleteModal}
            onClose={() => setOpenRunbookDeleteModal(false)}
            onConfirm={() => {
              handleDeleteRunbook(Number(runbookId));
              setOpenRunbookDeleteModal(false);
              navigate(-1);
            }}
          />

          <CommonFormModal
            open={openTemplateDeleteModal}
            title="Delete Template"
            onClose={() => setOpenTemplateDeleteModal(false)}
            onSubmit={handleDeleteTemplateConfirm}
            width={450}
            okText="Yes, delete"
            cancelText="Cancel"
          >
            <Typography>
              Do you want to delete this runbook as a template?
            </Typography>
          </CommonFormModal>

          <CreateRunbook
            open={openCreateManualModal}
            title="Edit Runbook"
            onClose={() => setOpenCreateManualModal(false)}
            onSubmit={handleEditSubmit((data) =>
              onUpdateRunbook(Number(runbookId), data),
            )}
            control={editControl}
            reset={resetEdit}
            isEdit={true}
            defaultData={runbookDataStore}
          />

          <RunbookDrawer
            isOpen={activityDrawerOpen}
            onClose={() => setActivityDrawerOpen(false)}
          >
            <ActivitylogDrawer
              data={activityLogs}
              onClose={() => setActivityDrawerOpen(false)}
            />
          </RunbookDrawer>
        </Box>
      </Box>
      <NotificationAppSnackbar
        openSnackbar={snack.open}
        onClose={handleSnackClose}
        messageSnackBar={snack.message}
        backgroundcolor={
          snack.isSuccess
            ? theme.palette.runbookStatuses.approve.bg
            : theme.palette.runbookStatuses.blocked.bg
        }
        icon={snack.isSuccess ? CheckCircleOutlineIcon : CancelIcon}
      />

      <NotificationAppSnackbar
        openSnackbar={executionSnack.open}
        onClose={handleExecutionSnackClose}
        messageSnackBar={executionSnack.message}
        backgroundcolor={
          executionSnack.isSuccess
            ? theme.palette.runbookStatuses.approve.bg
            : theme.palette.runbookStatuses.blocked.bg
        }
        icon={executionSnack.isSuccess ? CheckCircleOutlineIcon : CancelIcon}
      />
    </Box>
  );
};
