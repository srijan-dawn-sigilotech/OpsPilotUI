import { Box, CircularProgress, Typography } from "@mui/material";

const AppLoader = () => {
    console.log('Apploader', 'Apploader')
  return (
    <Box
      sx={{
        height: "100vh",
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        gap: 2,
        bgcolor: "background.default",
      }}
    >
      <CircularProgress size={50} />

      <Typography variant="body2" color="text.secondary">
        Starting the application...
      </Typography>
    </Box>
  );
};

export default AppLoader;