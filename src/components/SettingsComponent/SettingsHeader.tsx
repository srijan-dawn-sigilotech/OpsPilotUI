import { Box, Typography } from "@mui/material"

const SettingsHeader = () => {
  return (
     <Box
          sx={{
            width: "100%",
            p: 4,
            borderBottom: "1px solid #e5e7eb",
          }}
        >
          <Typography
            variant="h5"
            sx={{
              fontWeight: 600,
              fontSize: "1.5rem",
              color: "#111827",
              mb: 0.5,
            }}
          >
            Settings
          </Typography>

          <Typography
            variant="body2"
            sx={{
              color: "#6b7280",
              fontSize: "0.875rem",
            }}
          >
            Manage all the Runbook available on the platform
          </Typography>
        </Box>
  )
}

export default SettingsHeader