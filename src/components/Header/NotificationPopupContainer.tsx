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
  const playedNotificationIdsRef = useRef<Set<string>>(new Set());
  const visibleNotifications = [...queue].slice(-3).reverse();
  const latestNotification = queue[queue.length - 1];

  useEffect(() => {
    audioRef.current = new Audio(notificationSound);
  }, []);

  useEffect(() => {
    if (!latestNotification) return;

    if (playedNotificationIdsRef.current.has(latestNotification.nr_id)) {
      return;
    }

    playedNotificationIdsRef.current.add(latestNotification.nr_id);
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
    }
    audioRef.current?.play().catch(() => {
      // Ignore autoplay restrictions.
    });
  }, [latestNotification]);

  if (!visibleNotifications.length) return null;

  return (
    <>
      {visibleNotifications.map((notification, index) => (
        <NotificationAppSnackbar
          key={notification.nr_id}
          openSnackbar
          onClose={() => removeNotification(notification.nr_id)}
          messageSnackBar={notification.message}
          backgroundcolor="#ffffff"
          icon={NotificationsOutlined}
          autoHideDuration={5000}
          anchorOrigin={{ vertical: "top", horizontal: "right" }}
          topOffset={90 + index * 92}
        />
      ))}
    </>
  );
};

export default NotificationPopupContainer;
