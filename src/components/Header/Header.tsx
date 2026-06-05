import { Box, IconButton, Typography, Avatar, Badge } from "@mui/material";
import { NotificationsOutlined, Person } from "@mui/icons-material";
import { useState } from "react";
import { useAuthStore } from "../../store/AuthStore";
import { useNotificationPopupStore } from "../../store/notificationPopupStore";
import AccountPopover from "./AccountPopover";

const Header = ({ onOpenDrawer }: { onOpenDrawer: () => void; }) => {
  const userDetails = useAuthStore((state) => state.user);
  const unreadCount = useNotificationPopupStore((state) => state.unreadCount);
  const [accountPopup, setAccountPopUp] = useState(false);

  const stringAvatar = (name: string) => {
    if (!name) return "";
    const nameParts = name.trim().split(/\s+/);
    if (nameParts.length >= 2) {
      return `${nameParts[0][0]}${nameParts[1][0]}`.toUpperCase();
    }
    return nameParts[0].slice(0, 2).toUpperCase();
  };

  return (
    <Box
      display="flex"
      justifyContent="space-between"
      alignItems="center"
      borderBottom="1px solid #E4E4E4"
      width="100%"
      px={4}
      sx={{
        height: "74px",
        position: "sticky",
        top: 0,
        zIndex: { xs: 100, md: 1400, lg: 1400 },
        backgroundColor: "white",
        boxShadow: '0px 2px 8px rgba(0, 0, 0, 0.05)'
      }}
    >
      <Box />

      {/* Right Section */}
      <Box display="flex" alignItems="center" gap={2}>

        {/*  Notification */}
        <Box onClick={onOpenDrawer}>
          <IconButton
            sx={{
              backgroundColor: "#F2F4F7",
              width: 44,
              height: 44,
              borderRadius: "12px",
            }}
          >
            <Badge
              badgeContent={unreadCount}
              color="error"
              max={99}
              invisible={unreadCount === 0}
            >
              <NotificationsOutlined sx={{ color: "gray" }} />
            </Badge>
          </IconButton>
        </Box>

        {/* Profile */}
        <Box display="flex" alignItems="center" gap={1}>
          <Avatar
            sx={{
              bgcolor: "#F2F4F7",
              color: "#708090",
              height: 45,
              width: 45,
              cursor: "pointer"
            }}
            onClick={() => setAccountPopUp(!accountPopup)}
          >
            {/* <Person /> */}
            {userDetails?.username ? stringAvatar(userDetails.username) : <Person />}
          </Avatar>

          <Box>
            <Typography fontSize="18px" fontWeight={500} textTransform="capitalize">
              {userDetails?.username || "Guest"}
            </Typography>

            <Typography color="gray" textTransform="capitalize">
              {userDetails?.role}
            </Typography>
          </Box>
        </Box>
      </Box>
      <AccountPopover open={accountPopup} onClose={() => setAccountPopUp(false)} stringAvatar={stringAvatar} />
    </Box>
  );
};

export default Header;
