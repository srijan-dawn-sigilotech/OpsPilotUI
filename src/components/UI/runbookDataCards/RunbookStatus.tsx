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
    switch (status?.toUpperCase()) {
      case 'DRAFT': return { bg: '#f0f0f0', text: '#555', border: '#d9d9d9' };
      case 'ACTIVE': return { bg: '#e6f7ff', text: '#1890ff', border: '#91d5ff' };
      default: return { bg: '#fafafa', text: '#000', border: '#d9d9d9' };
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
