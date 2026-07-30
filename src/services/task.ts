import { api } from "./axios";

const task = {
  get: (url = "", config?: object) => api.get(`tasks/${url}`, config),
  post: (url = "", data?: unknown, config?: object) =>
    api.post(`tasks/${url}`, data, config),
  put: (url: string, data?: unknown, config?: object) =>
    api.put(`tasks/${url}`, data, config),
  patch: (url: string, data?: unknown) =>
    api.patch(`tasks/${url}`, data),
  delete: (url: string) => api.delete(`tasks/${url}`),
};

type AssignUserType = {
  taskId: number;
  assigneeId: number;
};

const formDataConfig = {
  headers: { "Content-Type": "multipart/form-data" },
};

export const postRunbookTask = (data: FormData) =>
  task.post("", data, formDataConfig);

export const getAllTask = (runbookId: number) =>
  task.get("", { params: { runbookId } });

export const getAllTasksInsideAStage = (
  runbookId: number,
  stageId: number,
) => task.get("", { params: { runbookId, stageId } });

export const getDependencyOptions = (id?: number) =>
  task.get(`${id}/dependency-options`);

export const getTaskDetailsById = (id: string | number) =>
  task.get(`${id}`);

export const editTaskById = (id: number, data: FormData) =>
  task.put(`${id}`, data, formDataConfig);

export const deleteTaskById = (id: number) =>
  task.delete(`${id}`);

export const getAllAssignedTasks = (runbookId: number) =>
  task.get("my-tasks", { params: { runbookId } });

export const getSameDepartment = (taskId: number) =>
  task.get(`${taskId}/same-department`);

export const multipleUserAssign = (taskId: number) =>
  task.patch(`${taskId}/multiple-assign`);

export const assignUser = (data: AssignUserType) =>
  task.patch("assign-user", data);
