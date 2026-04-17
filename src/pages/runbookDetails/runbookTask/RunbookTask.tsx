import { Box, Stack, Typography, Chip } from "@mui/material";
import DragIndicatorIcon from "@mui/icons-material/DragIndicator";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import {useRunbookStore } from '../../../store/runbookStore';

export const RunbookTask = ({
  
//  priority,
  assignedTo,
  duration,
  title,
  index,
  department,
  startIcon,
  onClick,
  isGate
}: any) => {
  // const isHigh = priority === "High";
  // const priorityColorMap: Record<
  //   string,
  //   { color: string; backgroundColor: string }
  // > = {
  //   LOW: { color: "#f58a2a", backgroundColor: "#fff8e1" }, // Red
  //   MEDIUM: { color: "#f58a2a", backgroundColor: "#fff8e1" }, // Orange
  //   HIGH: { color: "#c83434", backgroundColor: "#ffebee" }, // Green
  //   CRITICAL: { color: "#c83434", backgroundColor: "#ffebee" }, // Purple
  // };
    const { users } = useRunbookStore()
   const assignedUser = users.find((u: any) => u.userId === assignedTo);
   const displayName = assignedTo ? assignedUser?.username : department;
  
  return (
    
    <Box
      onClick={onClick}
      sx={{
        display: "flex",
        alignItems: "center",
        p: 2,
        borderBottom: "1px solid #f0f0f0",
        //isLast ? "none" : "1px solid #f0f0f0",
        "&:hover": { backgroundColor: "#fcfcfc" }, cursor:"pointer"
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
      {startIcon}

      {/* Main Content */}
      <Box sx={{ flexGrow: 1 }}>
       
        <Typography variant="body2" sx={{ fontWeight: 600, color: isGate?"#3B82F6":"#262626" }}>
           {isGate ? `Go/No-Go: ${title}` : title}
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
          { !isGate?
            <Box sx={{ display: "flex", alignItems: "center", color: "#8c8c8c" }}>
            <AccessTimeIcon
              sx={{
                display: { xs: "none", md: "flex" },
                fontSize: 14,
                mr: 0.5,
              }}
            />
            <Typography variant="caption">{duration} min </Typography>
          </Box>:""}
        
        </Stack>
      </Box>

      {/* Priority Tag */}
      {/* <Chip
        label={priority}
        size="small"
        sx={{
          height: 22,
          fontSize: "0.7rem",
          fontWeight: 700,
          backgroundColor:
            priorityColorMap[priority]?.backgroundColor || "#fff7e6",
          color: priorityColorMap[priority]?.color || "#faad14",
          border: `1px solid ${priorityColorMap[priority]?.color || "#ffe58f"}`,
          borderRadius: "12px",
        }}
      /> */}
    </Box>
  );
};
