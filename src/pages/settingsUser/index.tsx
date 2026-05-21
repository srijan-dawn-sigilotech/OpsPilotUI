import { Box } from "@mui/material";
import { Outlet } from "react-router-dom";
import SettingsSideMenu from "../../components/SettingsComponent/SettingsSideMenu";
import SettingsHeader from "../../components/SettingsComponent/SettingsHeader";
import SettingsMobileViewSideMenu from "../../components/SettingsComponent/SettingsMobileViewSideMenu";
const SettingsLayout = () => {
  return (
    <Box sx={{ height: "90vh", backgroundColor: "white" }}>
      <SettingsHeader />
      <Box><SettingsMobileViewSideMenu/></Box>
      <Box sx={{ display: "flex", height: "90vh" }}>
        <SettingsSideMenu />
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            px: 3,
            py: 3,
            width: "100%",
            height: "100%",
            backgroundColor: "white",
            overflow: "auto",
          }}
        >
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
};

export default SettingsLayout;

