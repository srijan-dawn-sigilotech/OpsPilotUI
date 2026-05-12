import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import PauseIcon from "@mui/icons-material/Pause";
import StopCircleIcon from "@mui/icons-material/StopCircle";
import AutoFixNormalIcon from "@mui/icons-material/AutoFixNormal";
import CancelIcon from "@mui/icons-material/Cancel";
import RocketLaunchIcon from "@mui/icons-material/RocketLaunch";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import KeyboardReturnIcon from "@mui/icons-material/KeyboardReturn";
import type { ReactNode } from "react";
import ViewQuiltIcon from "@mui/icons-material/ViewQuilt";

//import { SxProps, Theme } from "@mui/material";

// Define the shape of a single action object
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

  handleStartSimulate: (id: number) => void;
  handleStopSimulate: (id: number) => void;
  handleStatus: (status: string) => Promise<void>;
  handlePause: (id: number, isPaused: boolean) => void;
  handleExecutionStop: (id: number) => void;

  setShowConfirmStop: (val: boolean) => void;
  setOpen: (val: boolean) => void;
  setActiveRunbook: (val: boolean) => void;
};

export const useRunbookActions = ({
  status,
  startSimulate,
  isMyTaskView,
  isPaused,
  runbookId,
  handleStartSimulate,
  handleStopSimulate,
  handleStatus,
  handlePause,
  handleExecutionStop,
  setShowConfirmStop,
  setOpen,
  setActiveRunbook,
}: Props): RunbookAction[] => {
  return [
    {
      label: "Start Simulate",
      show: status === "READY" && !startSimulate && !isMyTaskView,
      icon: <AutoFixNormalIcon sx={{ color: "#2E7D32" }} />,
      onClick: () => handleStartSimulate(runbookId),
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
      show: status === "READY" && startSimulate && !isMyTaskView,
      icon: <StopCircleIcon sx={{ color: "#C62828" }} />,
      onClick: () => handleStopSimulate(runbookId),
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
      show: status === "READY" && !isMyTaskView,
      icon: <KeyboardReturnIcon />,
      onClick: () =>
        startSimulate ? setShowConfirmStop(true) : handleStatus("DRAFT"),
      sx: {
        bgcolor: "#fff",
        color: "#000",
        width: "auto",
        border: { xs: "none", lg: "1px solid #e0e0e0" },
        fontWeight: "bold",
        "&:hover": { bgcolor: "#f5f5f5" },
      },
    },
    {
      label: "Schedule",
      show: status === "READY" && !isMyTaskView,
      icon: <CalendarMonthIcon sx={{ color: "#EF6C00" }} />,
      onClick: () => setOpen(true),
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
      show: (status === "READY" || status === "UPCOMING") && !isMyTaskView,
      icon: <PlayArrowIcon sx={{ color: "#1565C0" }} />,
      onClick: () => {
        const execute = async () => {
          if (startSimulate) {
            setActiveRunbook(true);
          } else {
            await handleStatus("ACTIVE");
          }
        };
        execute();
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
      show: status === "DRAFT",
      icon: <RocketLaunchIcon />,
      onClick: () => handleStatus("READY"),
      sx: {
        bgcolor: { xs: "transparent", lg: "#1976d2" },
        color: { xs: "#1976d2", lg: "#fff" },
        fontWeight: "bold",
        "&:hover": { bgcolor: { xs: "", lg: "#1565C0" } },
      },
    },
    {
      label: isPaused ? "Resume" : "Pause",
      show: status === "ACTIVE" && !isMyTaskView,
      icon: isPaused ? (
        <PlayArrowIcon sx={{ color: "#2E7D32" }} />
      ) : (
        <PauseIcon sx={{ color: "#1565C0" }} />
      ),
      onClick: () => handlePause(runbookId, isPaused),
      sx: {
        bgcolor: { xs: "transparent", lg: isPaused ? "#E8F5E9" : "#E3F2FD" },
        color: isPaused ? "#2E7D32" : "#1565C0",
        fontWeight: "bold",
        "&:hover": {
          bgcolor: isPaused ? "#C8E6C9" : "#BBDEFB",
        },
      },
    },
    {
      label: "Abort",
      show: status === "ACTIVE" && !isMyTaskView,
      icon: <CancelIcon sx={{ color: "#C62828" }} />,
      onClick: () => handleExecutionStop(runbookId),
      sx: {
        bgcolor: { xs: "transparent", lg: "#FFEBEE" },
        border: { xs: "none", lg: "1px solid #C62828" },
        color: "#C62828",
        fontWeight: "bold",
        "&:hover": { bgcolor: "#FFCDD2" },
      },
    },
    {
      label: "Use as template",
      show: (status === "COMPLETED") && !isMyTaskView,
      icon: <ViewQuiltIcon sx={{ color: "#1565C0" }} />,
      onClick: () => {
        
      },
      sx: {
        bgcolor: { xs: "transparent", lg: "#E3F2FD" },
        color: "#1565C0",
        border: { xs: "transparent", lg: "1px solid #1565C0" },
        fontWeight: "bold",
        "&:hover": { bgcolor: "#BBDEFB" },
      },
    },
  ];
};
