import { styled } from "@mui/material/styles";
import LinearProgress, {
  linearProgressClasses,
} from "@mui/material/LinearProgress";
import { Box } from "@mui/material";

const BorderLinearProgress = styled(LinearProgress)(({ theme }) => ({
  height: 10,
  borderRadius: 5,
  width: 180,

  [`&.${linearProgressClasses.colorPrimary}`]: {
    backgroundColor: theme.palette.grey[300],
    
  },

  [`& .${linearProgressClasses.bar}`]: {
    borderRadius: 5,
    backgroundColor: "#10b981",
    ...theme.applyStyles('dark', {
      backgroundColor: '#308fe8',
    }),               
  } 
}));

export default function RunbookProgressBar({ value = 80 }: { value?: number }) {
  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
      <BorderLinearProgress variant="determinate" value={value} />

      <Box
        sx={{
          display: "flex",
          backgroundColor: "#ecfdf5",
          border: 1,
          borderColor: "#a7f3d0",
          color: "#10b981",
          fontSize: "12px",
          padding: 0.7,
          fontWeight: "bold",
          borderRadius: 10,
          height: 25,
          justifyContent: "center",
          alignItems: "center",
          width: 45,
        }}>
        {value}%
      </Box>
    </Box>
  );
}