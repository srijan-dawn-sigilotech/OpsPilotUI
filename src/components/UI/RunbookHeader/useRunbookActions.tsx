import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import PauseIcon from "@mui/icons-material/Pause";
import StopCircleIcon from "@mui/icons-material/StopCircle";
import AutoFixNormalIcon from "@mui/icons-material/AutoFixNormal";
import CancelIcon from "@mui/icons-material/Cancel";
import RocketLaunchIcon from "@mui/icons-material/RocketLaunch";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import KeyboardReturnIcon from "@mui/icons-material/KeyboardReturn";
import ViewQuiltIcon from "@mui/icons-material/ViewQuilt";
import type { ReactNode } from "react";
import { RUNBOOK_STATUS } from "../../../constants/constants";

export interface RunbookAction {
  label: string;
  show: boolean;
  icon: ReactNode;
  onClick: () => void | Promise<void>;
  sx: any;
}

type Props = {
  status: string;
  startSimulate: boolean;
  isMyTaskView?: boolean;
  isPaused: boolean;
  runbookId: number;
  isRunbookTemplate: boolean;
  handleStartSimulate: (id: number) => void;
  handleStopSimulate: (id: number) => void;
  handleStatus: (status: string) => Promise<void>;
  handlePause: (id: number, isPaused: boolean) => void;
  handleExecutionStop: (id: number) => void;
  createRunbookTemplate: (id: number) => Promise<void>;
  setShowConfirmStop: (val: boolean) => void;
  setOpen: (val: boolean) => void;
  setActiveRunbook: (val: boolean) => void;
  setOpenTemplateDeleteModal: (val: boolean) => void;
};

export const useRunbookActions = (props: Props): RunbookAction[] => {
  const navigate = useNavigate();
  const [isRunbookTemplateDelete, setIsRunbookTemplateDelete] = useState(false);
  return useMemo(() => {
    const showDeleteTemplate = props.isRunbookTemplate || isRunbookTemplateDelete;

    return [
      {
        label: "Start Simulate",
        show:
          props.status === RUNBOOK_STATUS.READY &&
          !props.startSimulate &&
          !props.isMyTaskView,
        icon: <AutoFixNormalIcon sx={{ color: "#2E7D32" }} />,
        onClick: () => props.handleStartSimulate(props.runbookId),
        sx: {
          bgcolor: { xs: "transparent", lg: "#E8F5E9" },
          color: "#2E7D32",
          border: { xs: "none", lg: "1px solid #2E7D32" },
          fontWeight: "bold",
          "&:hover": { bgcolor: "#C8E6C9" },
        },
      },
      {
        label: "Stop Simulate",
        show:
          props.status === RUNBOOK_STATUS.READY &&
          props.startSimulate &&
          !props.isMyTaskView,
        icon: <StopCircleIcon sx={{ color: "#C62828" }} />,
        onClick: () => props.handleStopSimulate(props.runbookId),
        sx: {
          bgcolor: { xs: "transparent", lg: "#FFEBEE" },
          color: "#C62828",
          border: { xs: "none", lg: "1px solid #C62828" },
          fontWeight: "bold",
          "&:hover": { bgcolor: "#FFCDD2" },
        },
      },
      {
        label: "Back to Draft",
        show: props.status === RUNBOOK_STATUS.READY && !props.isMyTaskView,
        icon: <KeyboardReturnIcon />,
        onClick: () =>
          props.startSimulate
            ? props.setShowConfirmStop(true)
            : props.handleStatus(RUNBOOK_STATUS.DRAFT),
        sx: {
          bgcolor: "#fff",
          color: "#000",
          border: { xs: "none", lg: "1px solid #e0e0e0" },
          fontWeight: "bold",
          "&:hover": { bgcolor: "#f5f5f5" },
        },
      },
      {
        label: "Schedule",
        show: props.status === RUNBOOK_STATUS.READY && !props.isMyTaskView,
        icon: <CalendarMonthIcon sx={{ color: "#EF6C00" }} />,
        onClick: () => props.setOpen(true),
        sx: {
          bgcolor: { xs: "transparent", lg: "#FFF3E0" },
          color: "#EF6C00",
          border: { xs: "none", lg: "1px solid #EF6C00" },
          fontWeight: "bold",
          "&:hover": { bgcolor: "#FFE0B2" },
        },
      },
      {
        label: "Run",
        show:
          (props.status === RUNBOOK_STATUS.READY || props.status === RUNBOOK_STATUS.UPCOMING) &&
          !props.isMyTaskView,
        icon: <PlayArrowIcon sx={{ color: "#1565C0" }} />,
        onClick: async () => {
          if (props.startSimulate) {
            props.setActiveRunbook(true);
          } else {
            await props.handleStatus(RUNBOOK_STATUS.ACTIVE);
          }
        },
        sx: {
          bgcolor: { xs: "transparent", lg: "#E3F2FD" },
          color: "#1565C0",
          border: { xs: "transparent", lg: "1px solid #1565C0" },
          fontWeight: "bold",
          "&:hover": { bgcolor: "#BBDEFB" },
        },
      },
      {
        label: "Publish",
        show: props.status === RUNBOOK_STATUS.DRAFT,
        icon: <RocketLaunchIcon />,
        onClick: () => props.handleStatus(RUNBOOK_STATUS.READY),
        sx: {
          bgcolor: { xs: "transparent", lg: "#1976d2" },
          color: { xs: "#1976d2", lg: "#fff" },
          fontWeight: "bold",
          "&:hover": { bgcolor: { xs: "", lg: "#1565C0" } },
        },
      },
      {
        label: props.isPaused ? "Resume" : "Pause",
        show: props.status === RUNBOOK_STATUS.ACTIVE && !props.isMyTaskView,
        icon: props.isPaused ? (
          <PlayArrowIcon sx={{ color: "#2E7D32" }} />
        ) : (
          <PauseIcon sx={{ color: "#1565C0" }} />
        ),
        onClick: () => props.handlePause(props.runbookId, props.isPaused),
        sx: {
          bgcolor: {
            xs: "transparent",
            lg: props.isPaused ? "#E8F5E9" : "#E3F2FD",
          },
          color: props.isPaused ? "#2E7D32" : "#1565C0",
          fontWeight: "bold",
          "&:hover": {
            bgcolor: props.isPaused ? "#C8E6C9" : "#BBDEFB",
          },
        },
      },
      {
        label: "Abort",
        show: props.status === RUNBOOK_STATUS.ACTIVE && !props.isMyTaskView,
        icon: <CancelIcon sx={{ color: "#C62828" }} />,
        onClick: () => props.handleExecutionStop(props.runbookId),
        sx: {
          bgcolor: { xs: "transparent", lg: "#FFEBEE" },
          border: { xs: "none", lg: "1px solid #C62828" },
          color: "#C62828",
          fontWeight: "bold",
          "&:hover": { bgcolor: "#FFCDD2" },
        },
      },
      {
        label: showDeleteTemplate ? "Delete Template" : "Use as template",
        show: props.status === "COMPLETED" && !props.isMyTaskView,
        icon: (
          <ViewQuiltIcon
            sx={{ color: showDeleteTemplate ? "#C62828" : "#1565C0" }}
          />
        ),
        onClick: () => {
          if (showDeleteTemplate) {
            props.setOpenTemplateDeleteModal(true);
            return;
          }

          if (!props.isRunbookTemplate) {
            props.createRunbookTemplate(props.runbookId);
            setIsRunbookTemplateDelete(true);
            navigate(-1);
          }
        },
        sx: {
          bgcolor: {
            xs: "transparent",
            lg: showDeleteTemplate ? "#FFEBEE" : "#E3F2FD",
          },
          color: showDeleteTemplate ? "#C62828" : "#1565C0",
          border: {
            xs: "transparent",
            lg: showDeleteTemplate ? "1px solid #C62828" : "1px solid #1565C0",
          },
          fontWeight: "bold",
          "&:hover": {
            bgcolor: showDeleteTemplate ? "#FFCDD2" : "#BBDEFB",
          },
        },
      },
    ];
  }, [
    props.status,
    props.startSimulate,
    props.isMyTaskView,
    props.isPaused,
    props.runbookId,
    props.isRunbookTemplate,
    props.handleStartSimulate,
    props.handleStopSimulate,
    props.handleStatus,
    props.handlePause,
    props.handleExecutionStop,
    props.createRunbookTemplate,
    props.setShowConfirmStop,
    props.setOpen,
    props.setActiveRunbook,
    props.setOpenTemplateDeleteModal,
    isRunbookTemplateDelete,
    navigate,
  ]);
};
