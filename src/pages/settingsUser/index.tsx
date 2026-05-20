import React, { useState } from "react";
import { 
  Box, 
  Typography, 
  List, 
  ListItemButton, 
  ListItemIcon, 
  ListItemText, 
  IconButton 
} from "@mui/material";
import SettingsIcon from '@mui/icons-material/SettingsOutlined';
import LockIcon from '@mui/icons-material/LockOutlined';
import NotificationsIcon from '@mui/icons-material/NotificationsNoneOutlined';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import BuildIcon from '@mui/icons-material/Build';
import MenuIcon from '@mui/icons-material/Menu';
import { GeneralSettingsForm } from "./GeneralSettingsForm";
import ChangePasswordForm from "../LoginForms/ChangePasswordForm/ChangePasswordForm";

const Settings = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isCollapsed, setIsCollapsed] = useState(false);

  // Layout configuration matching your side menu requirements
  const expandedWidth = 260;
  const collapsedWidth = 72;

  const menuItems = [
    { text: 'General Settings', icon: <BuildIcon /> },
    { text: 'Passwords', icon: <LockIcon /> },
    // { text: 'Notifications', icon: <NotificationsIcon /> },
  ];

  return (
    <>
      <Box
  sx={{
    backgroundColor: 'white',
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden', 
  }}
>
        {/* Header Section */}
        <Box 
          sx={{ 
            width: '100%',  
            p: 4,
            borderBottom: '1px solid #e5e7eb' 
          }}
        >
          <Typography 
            variant="h5" 
            sx={{ 
              fontWeight: 600, 
              fontSize: '1.5rem',
              color: '#111827', 
              mb: 0.5 
            }}
          >
            Settings
          </Typography>
          
          <Typography 
            variant="body2" 
            sx={{ 
              color: '#6b7280', 
              fontSize: '0.875rem' 
            }}
          >
            Manage all the Runbook available on the platform
          </Typography>
        </Box>

        {/* Master Body Layout Container */}
        <Box sx={{ display: 'flex', width: '100%',height:'100%' }}>
          
          {/* Collapsible Sidebar Menu */}
          <Box
            sx={{
              width: isCollapsed ? collapsedWidth : expandedWidth,
              transition: 'width 0.2s ease-in-out',
              borderRight: '1px solid #e0e0e0',
              // border:2,borderColor:'black',
              pt: 2,
              px: 2,
              overflowX: 'hidden',
              flexShrink: 0
            }}
          >
            {/* Toggle Button */}
            <Box sx={{ display: 'flex', justifyContent: isCollapsed ? 'center' : 'flex-end', mb: 2 }}>
              <IconButton onClick={() => setIsCollapsed(!isCollapsed)}>
                {isCollapsed ? <MenuIcon /> : <ChevronLeftIcon />}
              </IconButton>
            </Box>

            {/* Navigation Options */}
            <List sx={{ p: 0 }}>
              {menuItems.map((item, index) => {
                const isSelected = activeIndex === index;
                return (
                  <ListItemButton
                    key={item.text}
                    onClick={() => setActiveIndex(index)}
                    sx={{
                      minHeight: 48,
                      justifyContent: isCollapsed ? 'center' : 'flex-start',
                      px: isCollapsed ? 1.5 : 2,
                      mb: 1,
                      borderRadius: 3, 
                      backgroundColor: isSelected ? '#bcdcf5' : 'transparent',
                      color: isSelected ? '#0f4c81' : '#4b5563',
                      '&:hover': {
                        backgroundColor: isSelected ? '#a8cde9' : '#f3f4f6',
                      },
                    }}
                  >
                    <ListItemIcon
                      sx={{
                        minWidth: 0,
                        mr: isCollapsed ? 0 : 2,
                        justifyContent: 'center',
                        color: isSelected ? '#0f4c81' : '#4b5563',
                        '& svg': { fontSize: 20 }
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

          {/* Main Content Pane Placeholder */}
          <Box sx={{ flexGrow: 1, p: 4 }}>
            {activeIndex === 0 && <Typography variant="body1"><GeneralSettingsForm/></Typography>}
            {activeIndex === 1 && <Typography variant="body1"><ChangePasswordForm settingsView={true}/></Typography>}
            {/* {activeIndex === 2 && <Typography variant="body1">Notifications content will go here.</Typography>} */}
          </Box>

        </Box>
      </Box>
    </>
  );
};

export default Settings;
