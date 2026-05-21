import {
  Box,
  Typography,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  IconButton,
  Tabs,
  Tab,
} from "@mui/material";
import BuildIcon from "@mui/icons-material/Build";
import LockIcon from "@mui/icons-material/LockOutlined";
import MenuIcon from "@mui/icons-material/Menu";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../../routes/Routes";

const SettingsSideMenu = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const navigate = useNavigate();
  // Layout configuration matching your side menu requirements
  const expandedWidth = 260;
  const collapsedWidth = 72;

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
  const activeIndex = menuItems.findIndex(
    (item) => item.path === location.pathname,
  );
  return (
    <>
    <Box
      sx={{
        display: { xs: "none", sm: "none", lg: "block" },
        width: isCollapsed ? collapsedWidth : expandedWidth,
        transition: "width 0.2s ease-in-out",
        borderRight: "1px solid #e0e0e0",
        // border:2,borderColor:'black',
        pt: 2,
        px: 2,
        overflowX: "hidden",
        flexShrink: 0,
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: isCollapsed ? "center" : "flex-end",
          mb: 2,
        }}
      >
        <IconButton onClick={() => setIsCollapsed(!isCollapsed)}>
          {isCollapsed ? <MenuIcon /> : <ChevronLeftIcon />}
        </IconButton>
      </Box>

      <List sx={{ p: 0 }}>
        {menuItems.map((item, index) => {
          const isSelected = activeIndex === index;
          return (
            <ListItemButton
              key={item.text}
              onClick={(e) => navigate(item.path)}
              sx={{
                minHeight: 48,
                justifyContent: isCollapsed ? "center" : "flex-start",
                px: isCollapsed ? 1.5 : 2,
                mb: 1,
                borderRadius: 3,
                backgroundColor: isSelected ? "#bcdcf5" : "transparent",
                color: isSelected ? "#0f4c81" : "#4b5563",
                "&:hover": {
                  backgroundColor: isSelected ? "#a8cde9" : "#f3f4f6",
                },
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: 0,
                  mr: isCollapsed ? 0 : 2,
                  justifyContent: "center",
                  color: isSelected ? "#0f4c81" : "#4b5563",
                  "& svg": { fontSize: 20 },
                }}
              >
                {item.icon}
              </ListItemIcon>

              {!isCollapsed && (
                <ListItemText
                  primary={item.text}
                  // primaryTypographyProps={{
                  //   fontWeight: isSelected ? 600 : 500,
                  //   fontSize: '0.95rem'
                  // }}
                />
              )}
            </ListItemButton>
          );
        })}
      </List>
    </Box>

    </>
  );
};

export default SettingsSideMenu;
