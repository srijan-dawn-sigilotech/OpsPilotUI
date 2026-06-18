import {
  Box,
  Popover,
  Avatar,
  Typography,
  Button,
  Divider,
  Dialog,
  DialogContent,
  DialogTitle,
  DialogActions,
} from "@mui/material";
import { PersonAddOutlined } from "@mui/icons-material";
import { useAuthStore } from "../../store/AuthStore";
import { ROUTES } from "../../routes/Routes";
import { useNavigate } from "react-router-dom";
import React from "react";
import theme from "../../theme/Theme";

type AccountPopoverProps = {
  open: boolean;
  onClose: () => void;
  stringAvatar: (name: string) => string;
};

const AccountPopover = ({ open, onClose, stringAvatar }: AccountPopoverProps) => {
  const userDetails = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const [logoutDialogOpen, setLogoutDialogOpen] = React.useState(false);
  const navigate = useNavigate();

  const handleLogoutClick = () => {
    setLogoutDialogOpen(true);
  };

  const handleLogoutConfirm = () => {
    logout();
    setLogoutDialogOpen(false);
    onClose();
    navigate(ROUTES.login, { replace: true });
  };

  const handleLogoutCancel = () => {
    setLogoutDialogOpen(false);
  };

  return (
    <Popover

      open={open}
      onClose={onClose}
      anchorReference="anchorPosition"
      anchorPosition={{ top: 74, left: window.innerWidth - 0 }}
      transformOrigin={{
        vertical: "top",
        horizontal: "right",
      }}
      slotProps={{
        paper: {
          sx: {
            
           // visibility: { xs: 'hidden', sm: 'hidden', md: 'visible', lg: 'visible' },
            width: {xs:220,md:260,lg:360},
            borderRadius: "4px",
            boxShadow: "0px 4px 16px rgba(0, 0, 0, 0.15)",
          },
        },
      }}
    >

      <Box display="flex" px={3} py={2} gap={3} alignItems="flex-start">
        <Avatar
          sx={{
            display: { xs: 'none', sm: 'none', md: 'flex', lg: 'flex' },
            bgcolor: theme.palette.runbookStatuses.active.bg,
            color: theme.palette.runbookStatuses.active.main,
            width: 72,
            height: 72,
            fontSize: "24px",
            fontWeight: 500,
          }}
        >
          {userDetails?.username ? stringAvatar(userDetails.username) :null}
        </Avatar>
        <Box display="flex" flexDirection="column" gap={0.5}>
          <Typography
            fontSize="18px"
            fontWeight={600}
            sx={{color:theme.palette.secondary.dark}}
            lineHeight={1.2}
          >
            {userDetails?.username}
          </Typography>
          <Typography fontSize="13px" sx={{ color:theme.palette.secondary.main}}>
            {userDetails?.email}
          </Typography>
          <Typography fontSize="13px" sx={{ color:theme.palette.secondary.main}}>
            ROLE - {userDetails?.role }
          </Typography>

          <Box
            sx={{
              fontSize: "13px",
              color:theme.palette.primary.main,
              textDecoration: "underline",
              display: "inline-block",
              mt: 0.5,
              width: "fit-content",
              "&:hover": {
                color:theme.palette.runbookStatuses.upcoming.main,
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

      <Divider sx={{ borderColor: theme.palette.secondary.light }} />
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

      <Box
        display="flex"
        alignItems="center"
        gap={1.5}
        // px={3}
        py={3}
        sx={{
          cursor: "pointer",
          px: { xs: 1, md: 2, lg: 3 },
          py: { xs: 1, md: 2, lg: 3 },
          "&:hover": { backgroundColor: theme.palette.secondary.light, },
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
            border: "1px solid ",
            color: theme.palette.secondary.main,
          }}
        >
          <PersonAddOutlined sx={{ fontSize: "20px" }} />
        </Box>
        <Typography fontSize="13px" sx={{color:theme.palette.secondary.dark}}>
          Sign in with a different account
        </Typography>
      </Box>
    </Popover>
  );
};

export default AccountPopover;
