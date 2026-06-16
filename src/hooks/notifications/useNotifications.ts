import { useQuery } from "@tanstack/react-query";
import { getUserNotification, syncUserNotification } from "../../services/notification";
import { useNotificationPopupStore } from "../../store/notificationPopupStore";
import type { PopupNotification } from "../../store/notificationPopupStore";

interface getUserNotificationType {
  isRead: boolean;
  cursor: number | null;
};

interface SyncNotificationResponse {
  unreadCount: number;
  popups: PopupNotification[];
}

export const POLLING_INTERVAL = 20_000;       // polling = 20 seconds

export const useNotifications = (
  params: getUserNotificationType,
  enabled = true,
  refetchInterval: number | false = false,
) => {
  return useQuery({
    queryKey: ["notifications", params],
    queryFn: async () => {
      const res = await getUserNotification(params);
      return res.data;
    },
    enabled,
    refetchInterval,
    refetchIntervalInBackground: Boolean(refetchInterval),
  });
};

export const useSyncNotifications = (enabled = true) => {
  return useQuery({
    queryKey: ["notifications", "sync"],
    queryFn: async () => {
      const res = await syncUserNotification();
      const syncData: SyncNotificationResponse = res.data;
      const { pushNotifications, setUnreadCount } =
        useNotificationPopupStore.getState();
      setUnreadCount(syncData.unreadCount ?? 0);
      pushNotifications(syncData.popups ?? []);
      return syncData;
    }, enabled,
    refetchInterval: enabled ? POLLING_INTERVAL : false,
    refetchIntervalInBackground: true,
  });
};

const NotificationSyncProvider = () => {
  useSyncNotifications(true);
  return null;
}
export default NotificationSyncProvider;
