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
import theme from "../../../theme/Theme";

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
        icon: <AutoFixNormalIcon sx={{ color: theme.palette.runbookStatuses.approve.main }} />,
        onClick: () => props.handleStartSimulate(props.runbookId),
        sx: {
          bgcolor: { xs: "transparent", lg: theme.palette.runbookStatuses.active.bg },
          color: theme.palette.runbookStatuses.active.main,
          border: { xs: "none", lg: `1px solid ${theme.palette.runbookStatuses.active.main}` },
          fontWeight: "bold",
          "&:hover": { bgcolor:  theme.palette.runbookStatuses.active.bg },
        },
      },
      {
        label: "Stop Simulate",
        show:
          props.status === RUNBOOK_STATUS.READY &&
          props.startSimulate &&
          !props.isMyTaskView,
        icon: <StopCircleIcon sx={{ color: theme.palette.runbookStatuses.blocked.main }} />,
        onClick: () => props.handleStopSimulate(props.runbookId),
        sx: {
          bgcolor: { xs: "transparent", lg: theme.palette.runbookStatuses.blocked.bg },
          color: theme.palette.runbookStatuses.blocked.main,
          border: { xs: "none", lg: `1px solid ${theme.palette.runbookStatuses.blocked.main}` },
          fontWeight: "bold",
          "&:hover": { bgcolor: theme.palette.runbookStatuses.blocked.bg},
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
          bgcolor:theme.palette.primary.contrastText,
          color: "black",
          border: { xs: "none", lg: `1px solid ${theme.palette.divider}` },
          fontWeight: "bold",
          "&:hover": { bgcolor: theme.palette.grey[100] },
        },
      },
      {
        label: "Schedule",
        show: props.status === RUNBOOK_STATUS.READY && !props.isMyTaskView,
        icon: <CalendarMonthIcon sx={{ color: theme.palette.runbookStatuses.upcoming.main }} />,
        onClick: () => props.setOpen(true),
        sx: {
          bgcolor: { xs: "transparent", lg: theme.palette.runbookStatuses.upcoming.bg  },
          color: theme.palette.runbookStatuses.upcoming.main,
          border: { xs: "none", lg: `1px solid ${theme.palette.runbookStatuses.upcoming.main}` },
          fontWeight: "bold",
          "&:hover": { bgcolor: theme.palette.runbookStatuses.upcoming.bg },
        },
      },
      {
        label: "Run",
        show:
          (props.status === RUNBOOK_STATUS.READY || props.status === RUNBOOK_STATUS.UPCOMING) &&
          !props.isMyTaskView,
        icon: <PlayArrowIcon sx={{ color: theme.palette.primary.main }} />,
        onClick: async () => {
          if (props.startSimulate) {
            props.setActiveRunbook(true);
          } else {
            await props.handleStatus(RUNBOOK_STATUS.ACTIVE);
          }
        },
        sx: {
          bgcolor: { xs: "transparent", lg: theme.palette.runbookStatuses.ready.bg},
          color:  theme.palette.runbookStatuses.ready.main,
          border: { xs: "transparent", lg: `1px solid ${ theme.palette.runbookStatuses.ready.main}` },
          fontWeight: "bold",
          "&:hover": { bgcolor: theme.palette.runbookStatuses.ready.bg },
        },
      },
      {
        label: "Publish",
        show: props.status === RUNBOOK_STATUS.DRAFT,
        icon: <RocketLaunchIcon />,
        onClick: () => props.handleStatus(RUNBOOK_STATUS.READY),
        sx: {
          bgcolor: { xs: "transparent", lg: theme.palette.runbookStatuses.ready.main },
          color: { xs: theme.palette.runbookStatuses.ready.main, lg:theme.palette.primary.contrastText },
          fontWeight: "bold",
          "&:hover": { bgcolor: { xs: "", lg: theme.palette.primary.dark } },
        },
      },
      {
        label: props.isPaused ? "Resume" : "Pause",
        show: props.status === RUNBOOK_STATUS.ACTIVE && !props.isMyTaskView,
        icon: props.isPaused ? (
          <PlayArrowIcon sx={{ color: theme.palette.success.main }} />
        ) : (
          <PauseIcon sx={{ color: theme.palette.runbookStatuses.ready.main }} />
        ),
        onClick: () => props.handlePause(props.runbookId, props.isPaused),
        sx: {
          bgcolor: {
            xs: "transparent",
            lg: props.isPaused
              ? theme.palette.runbookStatuses.approve.bg
              : theme.palette.runbookStatuses.ready.bg,
          },
           color: props.isPaused
              ? theme.palette.runbookStatuses.approve.main
              : theme.palette.runbookStatuses.ready.main,
          border: {
            xs: "none",
            lg: `1px solid ${
              props.isPaused
                ? theme.palette.runbookStatuses.approve.main
                : theme.palette.runbookStatuses.ready.main
            }`,
          },
          fontWeight: "bold",
          "&:hover": {
            bgcolor: props.isPaused
              ? theme.palette.runbookStatuses.approve.bg
              : theme.palette.runbookStatuses.ready.bg,
          },
        },
      },
      {
        label: "Abort",
        show: props.status === RUNBOOK_STATUS.ACTIVE && !props.isMyTaskView,
        icon: <CancelIcon sx={{ color: theme.palette.runbookStatuses.blocked.main }} />,
        onClick: () => props.handleExecutionStop(props.runbookId),
        sx: {
          bgcolor: { xs: "transparent", lg: theme.palette.runbookStatuses.blocked.bg },
          border: { xs: "none", lg: `1px solid ${theme.palette.runbookStatuses.blocked.main}` },
          color: theme.palette.runbookStatuses.blocked.main,
          fontWeight: "bold",
          "&:hover": { bgcolor: theme.palette.runbookStatuses.blocked.bg },
        },
      },
      {
        label: showDeleteTemplate ? "Delete Template" : "Use as template",
        show: props.status === "COMPLETED" && !props.isMyTaskView,
        icon: (
          <ViewQuiltIcon
            sx={{ 
              color: showDeleteTemplate
                  ? theme.palette.runbookStatuses.blocked.main
                  : theme.palette.primary.dark,
            }}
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
            lg: showDeleteTemplate
              ? theme.palette.runbookStatuses.blocked.bg
              : theme.palette.runbookStatuses.ready.bg,
          },
          color: showDeleteTemplate
              ? theme.palette.runbookStatuses.blocked.main
              : theme.palette.runbookStatuses.ready.main,
          border: {
            xs: "transparent",
             lg: `1px solid ${
                showDeleteTemplate
                  ? theme.palette.runbookStatuses.blocked.main
                  : theme.palette.runbookStatuses.ready.main
              }`,
          },
          fontWeight: "bold",
          "&:hover": {
            bgcolor: showDeleteTemplate
                ? "#FFCDD2"
                : (theme.palette.primary as any)[100],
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
