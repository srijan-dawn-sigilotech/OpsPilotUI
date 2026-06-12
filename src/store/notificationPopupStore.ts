import { create } from "zustand";

export interface PopupNotification {
  nr_id: string;
  message: string;
}

interface NotificationPopupStore {
  unreadCount: number;
  queue: PopupNotification[];
  seenPopupIds: string[];

  setUnreadCount: (
    count: number,
  ) => void;

  pushNotifications: (
    notifications: PopupNotification[],
  ) => void;

  removeNotification: (
    id: string,
  ) => void;
}

export const useNotificationPopupStore =
  create<NotificationPopupStore>((set) => ({
    unreadCount: 0,
    queue: [],
    seenPopupIds: [],

    setUnreadCount: (count) =>
      set({
        unreadCount: Math.max(0, count),
      }),

    pushNotifications: (notifications) =>
      set((state) => {
        const queuedIds = new Set(state.queue.map((notification) => notification.nr_id));
        const seenIds = new Set(state.seenPopupIds);
        const freshNotifications = notifications.filter((notification) => {
          if (!notification.nr_id) return false;
          if (queuedIds.has(notification.nr_id)) return false;
          if (seenIds.has(notification.nr_id)) return false;
          return true;
        });

        if (!freshNotifications.length) {
          return {};
        }

        const nextQueue = [...state.queue, ...freshNotifications].slice(-3);

        return {
          queue: nextQueue,
          seenPopupIds: [...state.seenPopupIds, ...freshNotifications.map((notification) => notification.nr_id)],
        };
      }),

    removeNotification: (id) =>
      set((state) => ({
        queue: state.queue.filter(
          (n) => n.nr_id !== id,
        ),
      })),
  }));
