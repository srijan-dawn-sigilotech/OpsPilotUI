import { Box, Stack, Typography, Chip } from "@mui/material";
import DragIndicatorIcon from "@mui/icons-material/DragIndicator";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import { useRunbookStore } from "../../../store/runbookStore";
import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { RunbookStatus } from "../../../components/UI/runbookDataCards/RunbookStatus";
import { useLocation } from "react-router-dom";
export const MyTaskStep = ({
  users,
  assignedTo,
  duration,
  title,
  index,
  isLast,
  department,
  onClick,
  simStatus,
  taskStatus,
  runbookData,
  isGate,
}: any) => {
  const assignedUser = users.find((u: any) => u.userId === assignedTo);
  const displayName = assignedTo ? assignedUser?.username : department;
  //  const { id } = useParams<{ id: string }>();
  //  const {fetchRunbookDetails} = useRunbookStore();
  //  useEffect(()=>{
  //     if(!id) return;
  //     const getRunbookById = async() =>{
  //       try {
  //          await fetchRunbookDetails(Number(id))
  //       } catch (error) {
  //         console.error(error)
  //       }
  //     }
  //     getRunbookById();
  //  },[])
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const isPaused = params.get("isPaused") === "true";

  return (
    <Box
      onClick={onClick}
      sx={{
        display: "flex",
        alignItems: "center",
        p: 2,
        borderBottom: isLast ? "none" : "1px solid #f0f0f0",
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
        <DragIndicatorIcon
          sx={{ fontSize: 18, cursor: "grab", opacity: isGate ? 0.6 : 1 }}
        />
        <Typography variant="body2">{index + 1}</Typography>
      </Stack>

      {/* Main Content */}
      <Box sx={{ flexGrow: 1 }}>
        <Typography variant="body2" sx={{ fontWeight: 600, color: "#262626" }}>
          {title}
        </Typography>
        <Stack direction="row" spacing={2} sx={{ mt: 0.5 }}>
          <Box sx={{ display: "flex", alignItems: "center", color: "#1890ff" }}>
            <PersonOutlineIcon
              sx={{
                display: { xs: "none", md: "flex" },
                fontSize: 14,
                mr: 0.5,
              }}
            />
            <Typography variant="caption">{displayName}</Typography>
          </Box>
          {duration != null && (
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
              <Typography variant="caption">{duration} min </Typography>
            </Box>
          )}
        </Stack>
      </Box>

      {/* {simStatus ? (
        <RunbookStatus status={simStatus}/>
       ) : null}
      {taskStatus && !simStatus ? (
        <RunbookStatus status={taskStatus}/>
      ) : null} */}
      {/* {simStatus && runbookDetails?.runbookStatus?.statusName==="READY" ? (
        <RunbookStatus status={simStatus}/>
       ) : null}
      {taskStatus  && runbookDetails?.runbookStatus?.statusName==="ACTIVE"? (
        <RunbookStatus status={taskStatus}/>
      ) : null} */}
      {simStatus && runbookData?.runbookStatus?.statusName === "READY" ? (
        // <RunbookStatus status={simStatus}/>
        <>
          {runbookData?.runbookStatus?.statusName === "READY" ? (
            <RunbookStatus status={simStatus} />
          ) : null}
        </>
      ) : null}
      {taskStatus && runbookData?.runbookStatus?.statusName === "ACTIVE" ? (
        <RunbookStatus status={taskStatus} />
      ) : null}
    </Box>
  );
};
