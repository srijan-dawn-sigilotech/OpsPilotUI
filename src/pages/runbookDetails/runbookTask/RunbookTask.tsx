import { Box, Stack, Typography, Button } from "@mui/material";
import DragIndicatorIcon from "@mui/icons-material/DragIndicator";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import { useRunbookStore } from "../../../store/runbookStore";
import CommonFormModal from "../../../components/UI/CommonFormModal";
import { useState } from "react";
import { RunbookStatus } from "../../../components/UI/runbookDataCards/RunbookStatus";
import { RUNBOOK_STATUS } from "../../../constants/constants";
import {
  useActivateTask,
  useCompleteGate,
} from "../../../hooks/executions/useExecutionMutation";
import theme from "../../../theme/Theme";
import MobileActionMenu from "../../../components/UI/runbookDataCards/MobileActionMenu";
import RestartAltIcon from "@mui/icons-material/RestartAlt";
type FeedbackItem = {
  question: string;
  answer: string;
};
export const RunbookTask = ({
  runbookStatus,
  index,
  task,
  gate,
  simStatus,
  taskstatus,
  onClick,
  isGate,
  allSimsLocked,
  hasBlockedTask,
}: any) => {
  const { users } = useRunbookStore();
  const getDisplayName = () => {
    if (isGate) {
      const user = users.find((u: any) => u.userId === gate?.assignedToId);
      return gate?.assignedToId ? user?.username : gate?.decisionMaker;
    } else {
      const user = users.find((u: any) => u.userId === task?.assignedToId);
      return task?.assignedToId ? user?.username : task?.department;
    }
  };
  const parsedFeedback: FeedbackItem[] | undefined = task?.simFeedback
    ?.split("\n")
    .map((line: string) => {
      const [question, ...rest] = line.split(" — ");
      return {
        question,
        answer: rest.join(" — "),
      };
    });
  const [openModel, setOpenModel] = useState(false);
  const [executionActiveModal, setExecutionActiveModal] = useState(false);
  const { mutateAsync: activateTask, isPending: isActivating } =
    useActivateTask();
  const { mutateAsync: completeGate } = useCompleteGate();

  const handleExecutionActive = async () => {
  try {
    if (isGate) {
      await completeGate({
        gateId: gate?.gateId,
        status: "ACTIVE",
      });
    } else {
      await activateTask(task.taskId);
    }

    setExecutionActiveModal(false);
  } catch (error) {
    console.error(error);
  }
};
  const actions = [
    {
      label: "Revert Step",
      icon: <RestartAltIcon />,
      onClick: () => setExecutionActiveModal(true),
    },
  ];

  const visibilityRevertButton =
    task?.taskStatus?.statusName === "NOT STARTED" || gate?.gateStatus === "LOCKED" ? "hidden" : "visible";

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        pr: 2,
        pl: 2,
        backgroundColor: "white",
        border: `1px solid ${theme.palette.secondary.contrastText}`,
        "&:hover": { backgroundColor: theme.palette.secondary.light },
        cursor: "pointer",
      }}
    >
      {/* Drag handle and Index */}

      <Stack
        direction="row"
        spacing={1}
        alignItems="center"
        sx={{ width: 60, color: theme.palette.secondary.main }}
      >
        <DragIndicatorIcon sx={{ fontSize: 18, cursor: "grab" }} />
        <Typography variant="body2">{index + 1}</Typography>
      </Stack>

      <Box
        sx={{ flexGrow: 1, border: 0, display: "flex", padding: 2 }}
        onClick={onClick}
      >
        {/* <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center" }}>{startIcon}</Box> */}
        {/* Main Content */}
        <Box sx={{ flexGrow: 1, border: 0 }}>
          <Typography
            variant="body2"
            sx={{
              fontWeight: 600,
              color: isGate
                ? theme.palette.primary.main
                : theme.palette.secondary.dark,
            }}
          >
            {isGate ? `Go/No-Go: ${gate?.gateName}` : task?.taskName}
          </Typography>
          <Stack direction="row" spacing={2} sx={{ mt: 0.5 }}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                color: theme.palette.primary.main,
              }}
            >
              <PersonOutlineIcon
                sx={{
                  display: { xs: "none", md: "flex" },
                  fontSize: 14,
                  mr: 0.5,
                }}
              />
              <Typography variant="caption">{getDisplayName()}</Typography>
            </Box>
            {!isGate ? (
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  color: theme.palette.secondary.main,
                }}
              >
                <AccessTimeIcon
                  sx={{
                    display: { xs: "none", md: "flex" },
                    fontSize: 14,
                    mr: 0.5,
                  }}
                />
                <Typography variant="caption">
                  {task?.taskStatus?.statusName === "DONE"
                    ? task?.actualDuration
                    : task?.estimatedDuration}{" "}
                  min{" "}
                </Typography>
              </Box>
            ) : null}
            {runbookStatus === "COMPLETED" ? (
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  color: theme.palette.secondary.main,
                }}
              >
                <Typography variant="caption">
                  {task?.dependency?.dependencyName}
                </Typography>
                <Typography variant="caption"></Typography>
              </Box>
            ) : null}
          </Stack>
        </Box>
      </Box>
      {simStatus && runbookStatus === RUNBOOK_STATUS.READY ? (
        <>
          {!allSimsLocked ? (
            <Button
              onClick={!isGate ? () => setOpenModel(true) : undefined}
              size="small"
              disabled={simStatus?.trim().toUpperCase() !== "DONE"}
              sx={{
                height: 22,
                minWidth: "auto",
                fontSize: "0.72rem",
                borderRadius: "12px",
                textTransform: "none",
                px: 1.2,
              }}
            >
              <RunbookStatus status={simStatus} />
            </Button>
          ) : null}
        </>
      ) : null}
      {taskstatus && runbookStatus === RUNBOOK_STATUS.ACTIVE ? (
        <Button
          // onClick={() => setExecutionActiveModal(true)}
          size="small"
          sx={{
            height: 22,
            minWidth: "auto",
            fontSize: "0.72rem",
            borderRadius: "12px",
            textTransform: "none",
            px: 1.2,
          }}
        >
          <RunbookStatus status={taskstatus} />
        </Button>
      ) : null}

      {hasBlockedTask && (
        <Box sx={{ visibility: visibilityRevertButton }}>
          <MobileActionMenu
            actions={actions.map(({ label, onClick }) => ({
              label,
              onClick,
            }))}
          />
        </Box>
      )}

      <CommonFormModal
        open={openModel}
        title="Feedback"
        onClose={() => {
          setOpenModel(false);
        }}
        onSubmit={() => {
          setOpenModel(false);
        }}
        width={450}
        okText="Done"
        cancelText=""
      >
        <Box sx={{ pt: 1 }}>
          {parsedFeedback?.map((item, i) => (
            <Typography
              key={i}
              sx={{
                fontSize: "15px",
                color: theme.palette.secondary.main,
                lineHeight: 1.5,
                display: "block",
                marginBottom: "8px",
              }}
            >
              <Box
                component="span"
                sx={{ fontWeight: 700, color: theme.palette.secondary.main }}
              >
                {item.question}
              </Box>

              <Box
                component="span"
                sx={{
                  fontWeight: 700,
                  color: item.answer?.includes("NO")
                    ? "red"
                    : theme.palette.runbookStatuses.active.main,
                }}
              >
                {item.answer && ` — ${item.answer}`}
              </Box>
            </Typography>
          ))}
        </Box>{" "}
      </CommonFormModal>

      <CommonFormModal
        open={executionActiveModal}
        title="Start Execution"
        onClose={() => {
          setExecutionActiveModal(false);
        }}
        onSubmit={() => handleExecutionActive()}
        width={450}
        okText={isActivating ? "Starting..." : "Done"}
        cancelText=""
      >
        <Box>
          <RestartAltIcon /> Do you want to start the execution from this step ?
        </Box>
      </CommonFormModal>
    </Box>
  );
};
