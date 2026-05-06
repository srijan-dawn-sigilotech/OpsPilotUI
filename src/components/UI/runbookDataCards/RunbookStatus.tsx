import { Box } from "@mui/material";

// 1. Update the interface to include 'status'
interface StageModalProp {
  status: string; // <--- Add this line
  sx?: any;       // (Optional) if you use the sx prop
}

// 2. Apply it to the component
export const RunbookStatus = ({ status, sx }: StageModalProp) => {
  // Your logic here...
  const getStyles = (status: string) => {
  const key = String(status || "").toUpperCase();

  switch (key) {
    case "DRAFT":
      return { bg: "#f0f0f0", text: "#555", border: "#d9d9d9" };

    
    case "RUNNING":
    case "APPROVED":
      return { bg: "#DBFCE7", text: "#1B5E20", border: "#b7eb8f" };

    case "NOT STARTED":
    case "LOCKED":
      return { bg: "#eeeeee", text: "#000", border: "#d9d9d9" };

    case "IN PROGRESS":
    case "READY":
    case "ACTIVE":
      return { bg: "#e3f2fd", text: "#1565c0", border: "#90caf9" }; // ✅ BLUE

    case "BLOCKED":
      return { bg: "#fff3e0", text: "#e65100", border: "#ffcc80" };

    case "DONE":
    case "COMPLETED":
    case "APPROVED":
    case "APPROVE":
      return { bg: "#DBFCE7", text: "#1B5E20", border: "#b7eb8f" }; 

    case "FAILED":
    case "REJECTED":
      return { bg: "#ffebee", text: "#c62828", border: "#ef9a9a" };

    case "SKIPPED":
      return { bg: "#f3e5f5", text: "#6a1b9a", border: "#ce93d8" };

    default:
      return { bg: "#fafafa", text: "#000", border: "#d9d9d9" };
  }
};
  

  const styles = getStyles(status);

  return (
    <Box
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: styles.bg,
        color: styles.text,
        border: `1px solid ${styles.border}`,
        px: 1.5,
        borderRadius: 10,
        fontSize: "12px",
        fontWeight: "bold",
        height: 22,
        ...sx,
      }}
    >
      {status}
    </Box>
  );
};
