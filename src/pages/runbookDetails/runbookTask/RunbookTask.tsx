import { Box, Stack, Typography, Button } from "@mui/material";
import DragIndicatorIcon from "@mui/icons-material/DragIndicator";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import { useRunbookStore } from "../../../store/runbookStore";
import CommonFormModal from "../../../components/UI/CommonFormModal";
import { useState } from "react";
import { RunbookStatus } from "../../../components/UI/runbookDataCards/RunbookStatus";
import { useParams } from "react-router-dom";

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
}: any) => {
  const { users } = useRunbookStore();
  const getDisplayName = () => {
    if (isGate) {
      const user = users.find((u) => u.userId === gate?.assignedToId);
      return gate?.assignedToId ? user?.username : gate?.decisionMaker;
    } else {
      const user = users.find((u) => u.userId === task?.assignedToId);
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
  //const displayGateName=gate?.assignedToId ? assignedGateUser?.username : gate?.decision
  const [openModel, setOpenModel] = useState(false);

  // const statusChipSx = (statusName: string) => {
  //   const key = String(statusName || "").toUpperCase();
  //   if (key === "ACTIVE" || key === "RUNNING") {
  //     return { backgroundColor: "#DBFCE7", color: "#1B5E20", fontWeight: 700 };
  //   }
  //   if (key === "COMPLETED" || key === "DONE") {
  //     return { backgroundColor: "#E8F0FF", color: "#0263a1", fontWeight: 700 };
  //   }
  //   if (key === "REJECTED" || key === "FAILED") {
  //     return { backgroundColor: "#ffebee", color: "#c62828", fontWeight: 700 };
  //   }
  //   if (key === "APPROVE") {
  //     return { backgroundColor: "#DBFCE7", color: "#1B5E20", fontWeight: 700 };
  //   }
  //   return { fontWeight: 700 };
  // };

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        pr: 2,
        pl: 2,
        //borderBottom: "1px solid #f0f0f0",
        backgroundColor: "white",
        //borderRadius:"20px",
        border: `1px solid #e7e9e7`,
        //isLast ? "none" : "1px solid #f0f0f0",
        "&:hover": { backgroundColor: "#fcfcfc" },
        cursor: "pointer",
      }}
    >
      {/* Drag handle and Index */}

      <Stack
        direction="row"
        spacing={1}
        alignItems="center"
        sx={{ width: 60, color: "#bfbfbf" }}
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
            sx={{ fontWeight: 600, color: isGate ? "#3B82F6" : "#262626" }}
          >
            {isGate ? `Go/No-Go: ${gate?.gateName}` : task?.taskName}
          </Typography>
          <Stack direction="row" spacing={2} sx={{ mt: 0.5 }}>
            <Box
              sx={{ display: "flex", alignItems: "center", color: "#1890ff" }}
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
                sx={{ display: "flex", alignItems: "center", color: "#8c8c8c" }}
              >
                <AccessTimeIcon
                  sx={{
                    display: { xs: "none", md: "flex" },
                    fontSize: 14,
                    mr: 0.5,
                  }}
                />
                <Typography variant="caption">{task?.duration} min </Typography>
              </Box>
            ) : null}
            {runbookStatus === "COMPLETED" ? (
            <Box
              sx={{ display: "flex", alignItems: "center", color: "#8c8c8c" }}
            >
                <Typography variant="caption">
                  {task?.dependency?.dependencyName}
                </Typography>
                <Typography variant="caption"></Typography>
            </Box>):null}
          </Stack>
        </Box>
      </Box>
      {simStatus && runbookStatus === "READY" ? (
        // <RunbookStatus status={simStatus}/>
        <>
          {runbookStatus === "READY" ? (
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
                // ...statusChipSx(simStatus),
              }}
            >
              <RunbookStatus status={simStatus} />
            </Button>
          ) : null}
        </>
      ) : null}
      {taskstatus && runbookStatus === "ACTIVE" ? (
        <RunbookStatus status={taskstatus} />
      ) : null}

      {/* {(simStatus !== "LOCKED" && simStatus !== "ACTIVE") && runbookStatus === "READY" ? (
        <Button
          onClick={!isGate ? () => setOpenModel(true) : undefined}
          size="small"
          sx={{
            height: 22,
            minWidth: "auto",
            fontSize: "0.72rem",
            borderRadius: "12px",
            textTransform: "none",
            px: 1.2,
            ...statusChipSx(simStatus),
          }}
        >
          {simStatus}
        </Button>
      ) : null} */}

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
                color: "#333",
                lineHeight: 1.5,
                display: "block",
                marginBottom: "8px",
              }}
            >
              <Box component="span" sx={{ fontWeight: 700, color: "#434343" }}>
                {item.question}
              </Box>

              <Box
                component="span"
                sx={{
                  fontWeight: 700,
                  color: item.answer?.includes("NO") ? "red" : "#2e7d32",
                }}
              >
                {item.answer && ` — ${item.answer}`}
              </Box>
            </Typography>
          ))}
        </Box>{" "}
        {/* <Box sx={{ pt: 1 }}>
          {task?.simFeedback?.split('\n').map((line: any, i: any) => {
            const parts = line.split(' — ');
            const question = parts[0];
            const answer = parts.slice(1).join(' — ');
            const colorAnswer = answer.includes("NO") ? "red" : "#2e7d32";
            return (
              <Typography key={i} sx={{
                fontSize: '15px',
                color: '#333',
                lineHeight: 1.5,
                display: 'block',
                marginBottom: '8px'
              }}>
                <Box component="span" sx={{ fontWeight: 700, color: '#434343' }}>
                  {question}
                </Box>
                <Box component="span" sx={{ fontWeight: 700, color: colorAnswer }}>
                  {answer && ` — ${answer}`}
                </Box>
              </Typography>
            );
          })}
        </Box> */}
      </CommonFormModal>
    </Box>
  );
};
