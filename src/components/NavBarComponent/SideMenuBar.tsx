import * as React from 'react';
import { styled } from '@mui/material/styles';
import type { CSSObject, Theme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import MuiDrawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import { useTheme, useMediaQuery } from "@mui/material";
import LogoutIcon from '@mui/icons-material/Logout';

import { menuConfig } from './MenuConfig/MenuConfig';
import { NavLink, useNavigate } from 'react-router-dom';

import { ROUTES } from '../../routes/Routes';
import { hasAccess } from '../../utils/hasAccess';
import type { Role } from '../../constants/roles';
import { useAuthStore } from '../../store/AuthStore';

const drawerWidth = 240;

const openedMixin = (theme: Theme): CSSObject => ({
  width: drawerWidth,
  transition: theme.transitions.create('width', {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.enteringScreen,
  }),
  overflowX: 'hidden',
});

const closedMixin = (theme: Theme): CSSObject => ({
  transition: theme.transitions.create('width', {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  overflowX: 'hidden',
  width: `calc(${theme.spacing(7)} + 1px)`,
  [theme.breakpoints.up('sm')]: {
    width: `calc(${theme.spacing(8)} + 1px)`,
  },
});

const Drawer = styled(MuiDrawer, {
  shouldForwardProp: (prop) => prop !== 'open',
})(({ theme }) => ({
  width: drawerWidth,
  flexShrink: 0,
  whiteSpace: 'nowrap',
  boxSizing: 'border-box',
  variants: [
    {
      props: ({ open }) => open,
      style: {
        ...openedMixin(theme),
        '& .MuiDrawer-paper': openedMixin(theme),
      },
    },
    {
      props: ({ open }) => !open,
      style: {
        ...closedMixin(theme),
        '& .MuiDrawer-paper': closedMixin(theme),
      },
    },
  ],
}));



export default function MiniDrawer() {
  const theme = useTheme();
  const isTabletOrBelow = useMediaQuery(theme.breakpoints.down("md"));
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  console.log(isMobile)
  const [open, setOpen] = React.useState(!isMobile);
  const navigate = useNavigate();

React.useEffect(() => {
  if (isMobile) {
    setOpen(false);        // mobile → closed
  } else if (isTabletOrBelow) {
    setOpen(false);        // tablet → collapsed
  } else {
    setOpen(true);         // desktop → open
  }
}, [isMobile, isTabletOrBelow]);

  const handleDrawerToggle = () => {
    setOpen((prev) => !prev);
  };

  const handleLogout = () => {
    localStorage.removeItem("API_token");
    // clearUser();
    // useAuthStore
    navigate(ROUTES.login);
  };

 const userDetails =  useAuthStore((state)=>state.user);
 const userRole = (userDetails as any)?.role as Role | undefined;

  // const filteredMenu = menuConfig.filter(menu =>
  //   menu.roles.includes(userRole as string)
  // );
    const filteredMenu = menuConfig.filter((item) =>
    hasAccess(userRole, item.path)
  );

  return (
    <Box>
      <Drawer
        variant="permanent"
        open={open}
        sx={{
          height: "100vh",
          "& .MuiDrawer-paper": {
            transition: "all 0.4s ease",
          },
        }}
      >
        <Box
          sx={{
            backgroundColor: '#0077D4',
            height: '100vh',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {/* Logo */}
          <Box>
            <Box className="border-0 p-0 h-18.5 border-b border-blue-500">
              <Box sx={{ paddingTop: 3, paddingLeft: 1.5, display: 'flex', gap: 1 }}>
                <Box className="w-10 h-7 rounded-md bg-linear-to-r from-lime-400 to-emerald-400" />
                {open && (
                  <Typography variant="h6" sx={{ color: 'white' }}>
                    Riyaso
                  </Typography>
                )}
              </Box>
            </Box>
          </Box>

          {/* Toggle Button */}
          <Box
            sx={{
              display: 'flex',
              justifyContent: open ? 'end' : 'center',
            }}
          >
            {(isMobile || isTabletOrBelow)?"":
                <IconButton onClick={handleDrawerToggle}>
                  {!open ? (
                    <MenuIcon sx={{ color: 'white' }} />
                  ) : (
                    <ChevronLeftIcon sx={{ color: 'white' }} />
                  )}
                </IconButton>
            }
          </Box>

          {/* Menu Items */}
          <Box sx={{ flexGrow: 1 }}>
            <List>
              {filteredMenu.map((menu) => (
                <NavLink
                  to={menu.path}
                  key={menu.index}
                  style={{ textDecoration: 'none' }}
                >
                  <ListItem disablePadding sx={{ display: 'block', color: 'white' }}>
                    <ListItemButton
                      sx={{
                        minHeight: 48,
                        px: 2.5,
                        justifyContent: open ? 'initial' : 'center',
                      }}
                    >
                      <ListItemIcon
                        sx={{
                          minWidth: 0,
                          justifyContent: 'center',
                          color: 'white',
                          mr: open ? 3 : 'auto',
                        }}
                      >
                        <menu.icon />
                      </ListItemIcon>

                      <ListItemText
                        primary={menu.label}
                        sx={{ opacity: open ? 1 : 0 }}
                      />
                    </ListItemButton>
                  </ListItem>
                </NavLink>
              ))}
            </List>
          </Box>

          {/* Logout at Bottom */}
          <Box sx={{ borderTop: '1px solid rgba(255,255,255,0.2)' }}>
            <ListItem disablePadding sx={{ display: 'block', color: 'white' }}>
              <ListItemButton
                onClick={handleLogout}
                sx={{
                  minHeight: 48,
                  px: 2.5,
                  justifyContent: open ? 'initial' : 'center',
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: 0,
                    justifyContent: 'center',
                    color: 'white',
                    mr: open ? 3 : 'auto',
                  }}
                  onClick={()=>handleLogout()}
                >
                  <LogoutIcon />
                </ListItemIcon>

                <ListItemText
                  primary="Logout"
                  sx={{ opacity: open ? 1 : 0 }}
                />
              </ListItemButton>
            </ListItem>
          </Box>
        </Box>
      </Drawer>
    </Box>
  );
}