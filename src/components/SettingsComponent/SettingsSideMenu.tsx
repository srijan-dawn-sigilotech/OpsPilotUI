import {
  Box,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  IconButton,
} from "@mui/material";
import BuildIcon from "@mui/icons-material/Build";
import LockIcon from "@mui/icons-material/LockOutlined";
import MenuIcon from "@mui/icons-material/Menu";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../../routes/Routes";
import theme from "../../theme/Theme";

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
        borderRight: "1px solid ",
        borderColor:theme.palette.secondary.contrastText,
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
                backgroundColor: isSelected ? (theme.palette.primary as any)[100] : "transparent",
                color: isSelected ? theme.palette.primary.main : theme.palette.secondary.main,
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: 0,
                  mr: isCollapsed ? 0 : 2,
                  justifyContent: "center",
                  color: isSelected ? theme.palette.primary.dark :theme.palette.secondary.main,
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
