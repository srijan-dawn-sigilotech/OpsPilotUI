import { useEffect, useRef } from "react";
import { useNotificationPopupStore } from "../../store/notificationPopupStore";
import NotificationAppSnackbar from "../UI/NotificationAppSnackbar";
import { NotificationsOutlined } from "@mui/icons-material";
import notificationSound from "../../assets/notificationSound.mp3";
import theme from "../../theme/Theme";

const NotificationPopupContainer = () => {
  const queue = useNotificationPopupStore(s => s.queue);
  const removeNotification =
    useNotificationPopupStore(s => s.removeNotification);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const previousNotificationIdRef = useRef<string | null>(null);
  const currentNotification = queue[0];

  useEffect(() => {
    audioRef.current = new Audio(notificationSound);
  }, []);

  useEffect(() => {
    if (!currentNotification) return;

    if (previousNotificationIdRef.current !== currentNotification.nr_id) {
      previousNotificationIdRef.current = currentNotification.nr_id;
      if (audioRef.current) {
        audioRef.current.currentTime = 0;
      }
      audioRef.current?.play().catch(() => {
        // Ignore autoplay restrictions.
      });
    }

    const timer = setTimeout(() => {
      removeNotification(currentNotification.nr_id);
    }, 5000);

    return () => clearTimeout(timer);
  }, [currentNotification, removeNotification]);

  if (!currentNotification) return null;

  return (
    <NotificationAppSnackbar
      openSnackbar
      onClose={() =>
        removeNotification(currentNotification.nr_id)
      }
      messageSnackBar={currentNotification.message}
      backgroundcolor={theme.palette.primary.contrastText} 
      icon={NotificationsOutlined}
      autoHideDuration={5000}
      anchorOrigin={{ vertical: "top", horizontal: "right" }}
      topOffset={90}
      
    />
  );
};

export default NotificationPopupContainer;
