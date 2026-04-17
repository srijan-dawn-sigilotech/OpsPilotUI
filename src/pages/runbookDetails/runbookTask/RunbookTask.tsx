import { Box, Stack, Typography } from "@mui/material";
import DragIndicatorIcon from "@mui/icons-material/DragIndicator";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import AccessTimeIcon from "@mui/icons-material/AccessTime";

export const RunbookTask = ({
  users = [], // ✅ default
  assignedTo,
  duration,
  title,
  index,
  isLast,
  department,
  onClick,
}: any) => {
  const assignedUser =
    Array.isArray(users) && assignedTo
      ? users.find((u: any) => u.userId === assignedTo)
      : null;

  const displayName =
    assignedTo && assignedUser?.username
      ? assignedUser.username
      : department || "-";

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
      <Stack
        direction="row"
        spacing={1}
        alignItems="center"
        sx={{ width: 60, color: "#bfbfbf" }}
      >
        <DragIndicatorIcon sx={{ fontSize: 18, cursor: "grab" }} />
        <Typography variant="body2">{index + 1}</Typography>
      </Stack>

      <Box sx={{ flexGrow: 1 }}>
        <Typography sx={{ fontWeight: 600, color: "#262626" }}>
          {title || "-"}
        </Typography>

        <Stack direction="row" spacing={2} sx={{ mt: 0.5 }}>
          <Box sx={{ display: "flex", alignItems: "center", color: "#1890ff" }}>
            <PersonOutlineIcon
              sx={{ display: { xs: "none", md: "flex" }, fontSize: 14, mr: 0.5 }}
            />
            <Typography variant="caption">{displayName}</Typography>
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", color: "#8c8c8c" }}>
            <AccessTimeIcon
              sx={{ display: { xs: "none", md: "flex" }, fontSize: 14, mr: 0.5 }}
            />
            <Typography variant="caption">
              {duration ? `${duration} min` : "-"}
            </Typography>
          </Box>
        </Stack>
      </Box>
    </Box>
  );
};