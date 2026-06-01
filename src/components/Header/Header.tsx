import {
  Box,
  IconButton,
  Typography,
  Avatar,
  Badge,
} from "@mui/material";
import { NotificationsOutlined, Person } from "@mui/icons-material";
import { useEffect, useRef, useState } from "react";
import { useAuthStore } from "../../store/AuthStore";
import {
  useNotifications,
  useSyncNotifications,
} from "../../hooks/notifications/useNotifications";
import notificationSound from "../../assets/notificationSound.mp3";
import AccountPopover from "./AccountPopover";



type HeaderType = {
  onOpenDrawer: () => void;
};

const Header = ({ onOpenDrawer }: HeaderType) => {
  const userDetails = useAuthStore((state) => state.user);
  const previousUnseenCountRef = useRef<number | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [accountPopup, setAccountPopUp]= useState(false)

  useSyncNotifications(true);

  const handleOnClose = () =>{
    setAccountPopUp(false)
  }
  const { data: unseenNotifications } = useNotifications({
    isRead: false,
    cursor: null,
  }, true, 20000);

  const unseenCount =
    unseenNotifications?.counts?.unread ??
    unseenNotifications?.unreadCount ??
    unseenNotifications?.items?.length ??
    0;

  useEffect(() => {
    audioRef.current = new Audio(notificationSound);
  }, []);

  useEffect(() => {
    const previousUnseenCount = previousUnseenCountRef.current;
    previousUnseenCountRef.current = unseenCount;

    if (previousUnseenCount === null || unseenCount <= previousUnseenCount) {
      return;
    }
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
    }
    audioRef.current?.play().catch(() => {
    });
  }, [unseenCount]);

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
        zIndex: {xs:100,md:1400,lg:1400},
        backgroundColor: "white",
        boxShadow:'0px 2px 8px rgba(0, 0, 0, 0.05)'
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
              badgeContent={unseenCount}
              color="error"
              max={99}
              invisible={unseenCount === 0}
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
              cursor:"pointer"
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
      <AccountPopover open={accountPopup} onClose={()=>handleOnClose()}  stringAvatar={stringAvatar}/>
    </Box>
  );
};

export default Header;
