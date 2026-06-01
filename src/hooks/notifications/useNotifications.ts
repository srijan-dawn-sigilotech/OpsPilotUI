import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getUserNotification, syncUserNotification } from "../../services/notification";
interface getUserNotificationType{
    isRead:boolean,
    cursor:number|null
};

interface SyncNotificationResponse {
  items: any[]; 
  unreadCount?: number;
};

export const useNotifications = (
  params:getUserNotificationType,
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
  const queryClient = useQueryClient();

  return useQuery({
    queryKey: ["notifications", "sync"],
    queryFn: async () => {
      const res = await syncUserNotification();
      const syncData: SyncNotificationResponse = res.data;

      
      if (syncData.items && syncData.items.length > 0) {
        queryClient.setQueriesData({
          predicate: (query) =>
            query.queryKey[0] === "notifications" &&
            typeof query.queryKey[1] === "object",
        }, (oldData: any) => {
          if (!oldData) return oldData;
          if (!Array.isArray(oldData.items)) return oldData;

          const existingIds = new Set(oldData.items.map((item: any) => item.nr_id));
          const newItems = syncData.items.filter(
            (item: any) => !existingIds.has(item.nr_id),
          );

          return {
            ...oldData,
            items: [...newItems, ...oldData.items],
          };
        });
      }

      return syncData;
    },
    enabled,
    refetchInterval: enabled ? 20000 : false, 
    refetchIntervalInBackground: true,
  });
};
