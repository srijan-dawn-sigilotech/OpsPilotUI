import { Box, Tabs, Tab } from "@mui/material";
import BuildIcon from "@mui/icons-material/Build";
import LockIcon from "@mui/icons-material/LockOutlined";
import { useNavigate, useLocation } from "react-router-dom";
import { ROUTES } from "../../routes/Routes";
import theme from "../../theme/Theme";

const SettingsMobileViewSideMenu = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    {
      text: "General Settings",
      icon: <BuildIcon />,
      path: ROUTES.settingsGeneral,
    },
    {
      text: "Passwords",
      icon: <LockIcon />,
      path: ROUTES.settingsPassword,
    },
  ];

  // ✅ Get active tab from URL
  const activeIndex = menuItems.findIndex(
    (item) => item.path === location.pathname
  );

  return (
    <Box
      sx={{
        width: "100%",
        borderBottom: "1px solid",
        borderColor:theme.palette.secondary.light,
        display: { lg: "none" },
        
      }}
    >
      <Box
        sx={{
          borderBottom: "1px solid ",
          borderColor:theme.palette.secondary.light,
          backgroundColor: theme.palette.primary.contrastText,
          px: 2,
        }}
      >
        <Tabs
          value={activeIndex === -1 ? 0 : activeIndex} // fallback safety
          onChange={(e, newValue) =>
            navigate(menuItems[newValue].path)
          }
          variant="fullWidth"
          textColor="primary"
          indicatorColor="primary"
        >
          {menuItems.map((item) => (
            <Tab
              key={item.text}
              label={item.text}
              icon={item.icon}
              iconPosition="start"
              sx={{
                textTransform: "none",
                minHeight: 48,
                fontWeight: 600,
                ...theme.typography.body1
                // fontSize: "0.85rem",
              }}
            />
          ))}
        </Tabs>
      </Box>
    </Box>
  );
};

export default SettingsMobileViewSideMenu;