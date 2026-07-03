import { Box } from "@mui/material";
import theme from "../../../theme/Theme";


interface StageModalProp {
  status: string; 
  sx?: any;       
}

export const RunbookStatus = ({ status, sx }: StageModalProp) => {
  

   const STATUS_MAP: Record<string, keyof typeof theme.palette.runbookStatuses> = {
    DRAFT: "draft",
    RUNNING: "active",
    ACTIVE: "active",
    READY: "ready",
    UPCOMING: "upcoming",
    COMPLETED: "completed",
    Completed: "completed",
    APPROVE:"approve",
    BLOCKED:"blocked",
    SIMULATE: "simulate",

    DONE: "done",
    "IN PROGRESS": "inProgress",
    APPROVED: "done",
    REJECTED:"reject",
    REJECT:"reject",
    BLOCK:"blocked"

  };

  const statusKey =
    STATUS_MAP[String(status).toUpperCase()] || "draft";

  const palette = theme.palette.runbookStatuses[statusKey];

  return (
    <Box
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: palette.bg,
        color: palette.main,
        border: `1px solid ${palette.main}`,
        px: 1.5,
        borderRadius: 10,
        fontSize: {xs:"10px",md:"12px",lg:"12px"},
        fontWeight: "bold",
        height: 22,
        ...sx,
      }}
    >
      {status}
    </Box>
  );
};
