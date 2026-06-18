import { Box } from "@mui/material";
import { Outlet } from "react-router-dom";
import SettingsSideMenu from "../../components/SettingsComponent/SettingsSideMenu";
import SettingsHeader from "../../components/SettingsComponent/SettingsHeader";
import SettingsMobileViewSideMenu from "../../components/SettingsComponent/SettingsMobileViewSideMenu";
const SettingsLayout = () => {
  return (
    <Box sx={{ height: "90vh", backgroundColor: "transparent", }}>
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
            px: {xs:1,md:2,lg:3},
            py: {xs:1,md:2,lg:3},
            width: "100%",
            height: "100%",
            backgroundColor: "transparent",
            overflow: "hidden",
          }}
        >
          <Box
            sx={{
              // border: 2,
              overflowY: "scroll",
              backgroundColor: "white",
              p: { xs: 2, sm: 3, md: 4, lg: 0 },
              overflow: "auto",
              width: "auto",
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
