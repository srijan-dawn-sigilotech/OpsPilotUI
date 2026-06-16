import { Box } from "@mui/material";
import { Outlet } from "react-router-dom";
import SettingsSideMenu from "../../components/SettingsComponent/SettingsSideMenu";
import SettingsHeader from "../../components/SettingsComponent/SettingsHeader";
import SettingsMobileViewSideMenu from "../../components/SettingsComponent/SettingsMobileViewSideMenu";
const SettingsLayout = () => {
  return (
    <Box sx={{ height: "90vh", backgroundColor: "transparent" }}>
      <SettingsHeader />
      <Box>
        <SettingsMobileViewSideMenu />
      </Box>
      <Box sx={{ display: "flex", height: "90vh" }}>
        <SettingsSideMenu />
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            px: 3,
            py: 3,
            width: "100%",
            height: "100vh",
           // maxHeight: "200%",
            backgroundColor: "transparent",
            overflow: "hidden"
          }}
        >
          <Box
            sx={{
              backgroundColor: "white",
              p: { xs: 2, sm: 3, md: 4, lg:0 },
              overflow:"auto",
              width:'auto'
            }}
          >
            <Outlet />
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default SettingsLayout;
