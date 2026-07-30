import { api } from "./axios";

const notifications = {
  get: (url = "", config?: object) => api.get(`notifications/${url}`, config),
  patch: (url: string, data?: unknown) => api.patch(`notifications/${url}`, data),
  delete: (url: string) => api.delete(`notifications/${url}`),
};

interface GetUserNotificationType {
  isRead: boolean;
  cursor: number | null;
}

export const getUserNotification = (params: GetUserNotificationType) =>
  notifications.get("", { params });

export const readAllNotification = () =>
  notifications.patch("read-all");

export const readOneNotification = (id: number) =>
  notifications.patch(`${id}/read`);

export const deleteAllNotification = () =>
  notifications.delete("delete-all-read");

export const deleteOneNotification = (id: number) =>
  notifications.delete(`${id}`);

export const syncUserNotification = () =>
  notifications.get("sync");
