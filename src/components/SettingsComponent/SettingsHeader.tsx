import { Box, Typography } from "@mui/material"
import theme from "../../theme/Theme"

const SettingsHeader = () => {
  return (
     <Box
          sx={{
            width: "100%",
            p: {xs:1,sm:2,md:3,lg:4},
            borderBottom: `1px solid ${theme.palette.secondary.contrastText}` ,
            border:0,
           
          }}
        >
          <Typography
            // variant="h5"
            sx={{
              fontWeight: 600,
              ...theme.typography.h5,
              //fontSize: "1.5rem",
              color: "black",
              mb: 0.5,
            }}
          >
            Settings
          </Typography>

          <Typography
            variant="body2"
            sx={{
              color: theme.palette.secondary.main,
              fontSize: "0.875rem",
            }}
          >
            Manage all the Runbook available on the platform
          </Typography>
        </Box>
  )
}

export default SettingsHeader