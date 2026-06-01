import {
  Box,
  Popover,
  Avatar,
  Typography,
  Button,
  Divider,
  Link,
  Dialog,
  DialogContent,
  DialogTitle,
  DialogActions,
} from "@mui/material";
import { PersonAddOutlined, MoreHoriz } from "@mui/icons-material";
import { useAuthStore } from "../../store/AuthStore";
import { ROUTES } from "../../routes/Routes";
import { useNavigate } from "react-router-dom";
import React from "react";

type AccountPopoverProps = {
  open: boolean;
  //anchorEl: HTMLElement | null;
  onClose: () => void;
  stringAvatar: (name: string) => string;
};

const AccountPopover = ({
  open,
  onClose,
  stringAvatar,
}: AccountPopoverProps) => {
  const userDetails = useAuthStore((state) => state.user);
  //   const open = Boolean(anchorEl);
  const logout = useAuthStore((state) => state.logout);
  const [logoutDialogOpen, setLogoutDialogOpen] = React.useState(false);
  const navigate = useNavigate();
  const handleSignOut = () => {
    // Add your logout logic here
    onClose();
  };

  const handleLogoutClick = () => {
    setLogoutDialogOpen(true);
  };

  const handleLogoutConfirm = () => {
    logout();
    setLogoutDialogOpen(false);
    onClose();
    // showAuthSnackbar("success", "Logged out successfully.");
    navigate(ROUTES.login, { replace: true });
  };

  const handleLogoutCancel = () => {
    setLogoutDialogOpen(false);
  };

  return (
     <Popover
      
      open={open}
      onClose={onClose}
      // Fixes the floating alignment relative to screen bounds
      anchorReference="anchorPosition"
      anchorPosition={{ top: 74, left: window.innerWidth - 0 }} 
      transformOrigin={{
        vertical: "top",
        horizontal: "right",
      }}
      slotProps={{
        paper: {
          sx: {
            visibility:{xs:'hidden',sm:'hidden', md:'visible',lg:'visible'},
            width:360,
            borderRadius: "4px",
            boxShadow: "0px 4px 16px rgba(0, 0, 0, 0.15)",
          },
        },
      }}
    >
     

      {/* Profile Details Section */}
      <Box display="flex" px={3} py={2} gap={3} alignItems="flex-start">
        {/* Large Monogram Avatar */}
        <Avatar
          sx={{
            bgcolor: "#DFF6DD", 
            color: "#107C41", 
            width: 72,
            height: 72,
            fontSize: "24px",
            fontWeight: 500,
          }}
        >
          {userDetails?.username ? stringAvatar(userDetails.username) : "RD"}
        </Avatar>

        {/* Text Details */}
        <Box display="flex" flexDirection="column" gap={0.5}>
          <Typography
            fontSize="18px"
            fontWeight={600}
            color="#323130"
            lineHeight={1.2}
          >
            {userDetails?.username || "Riya Das"}
          </Typography>
          <Typography fontSize="13px" color="#605E5C">
            {userDetails?.email || "riya@sigilotech.com"}
          </Typography>

          <Box
            sx={{
              fontSize: "13px",
              color: "#0078D4",
              textDecoration: "underline",
              display: "inline-block", // Ensures margin and width behaviors apply properly
              mt: 0.5,
              width: "fit-content",
              "&:hover": {
                color: "#005a9e",
                cursor: "pointer",
              },
            }}
            onClick={() => {
              navigate(ROUTES.settingsGeneral);
              onClose();
            }}
          >
            View account
          </Box>

          <Box
            display="flex"
            alignItems="center"
            justifyContent="space-between"
            width="100%"
          
          >
          </Box>
        </Box>
      </Box>

      <Divider sx={{ borderColor: "#F3F2F1" }} />
      <Dialog open={logoutDialogOpen} onClose={handleLogoutCancel}>
        <DialogTitle>Confirm Logout</DialogTitle>
        <DialogContent>Are you sure you want to log out?</DialogContent>
        <DialogActions>
          <Button onClick={handleLogoutCancel}>Cancel</Button>
          <Button onClick={handleLogoutConfirm} variant="contained">
            Log out
          </Button>
        </DialogActions>
      </Dialog>

      {/* Bottom Footer Section */}
      <Box
        display="flex"
        alignItems="center"
        gap={1.5}
        px={3}
        py={3}
        sx={{
          cursor: "pointer",
          "&:hover": { backgroundColor: "#F3F2F1" },
        }}
        onClick={handleLogoutClick}
      >
        <Box
          display="flex"
          justifyContent="center"
          alignItems="center"
          sx={{
            width: 30,
            height: 30,
            borderRadius: "50%",
            border: "1px solid #A19F9D",
            color: "#605E5C",
          }}
        >
          <PersonAddOutlined sx={{ fontSize: "20px" }} />
        </Box>
        <Typography fontSize="13px" color="#323130">
          Sign in with a different account
        </Typography>
      </Box>
    </Popover>
  );
};

export default AccountPopover;
