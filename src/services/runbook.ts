import { api } from "./axios";

const runbook = {
  get: (url = "", config?: object) => api.get(`runbooks/${url}`, config),
  post: (url = "", data?: unknown) => api.post(`runbooks/${url}`, data),
  patch: (url: string, data?: unknown) => api.patch(`runbooks/${url}`, data),
  put: (url: string, data?: unknown) => api.put(`runbooks/${url}`, data),
  delete: (url: string) => api.delete(`runbooks/${url}`),
};

type CreateRunbookType = {
  startDate: string | null;
  runbookName: string;
  description: string | null;
};

type ScheduleUpcomingRunbookType = {
  startDate: string | null;
  runbookId: number | null;
};

type EditRunbookByIdType = {
  runbookStatus: string;
  runbookName: string;
  description: string;
};

export const createRunbook = (data: CreateRunbookType) =>
  runbook.post("", data);

export const getAllRunbooks = (status?: string) =>
  runbook.get("", {
    params: status ? { status: status.toLowerCase() } : undefined,
  });

export const scheduleUpcomingRunbook =
  (data: ScheduleUpcomingRunbookType) =>
    runbook.post("schedule", data);

export const countRunbooksByStatus = () =>
  runbook.get("status-count");

export const getRunbookDetailsById = (id: string | number) =>
  runbook.get(`${id}`);

export const getAssignedRunbooks = (status?: string) =>
  runbook.get("assigned-runbooks", {
    params: status ? { status: status.toLowerCase() } : undefined,
  });

export const publishRunbook = (runbookId: number) =>
  runbook.patch(`${runbookId}/publish`);

export const getRunbookTemplates = () =>
  runbook.get("get-templates");

export const createRunbookTemplate = (runbookId: number) =>
  runbook.patch(`${runbookId}/create-template`);

export const useRunbookTemplate = (runbookId: number) =>
  runbook.patch(`${runbookId}/use-template`);

export const editRunbookById = (
  runbookId: number,
  data: EditRunbookByIdType,
) => runbook.put(`${runbookId}`, data);

export const deleteRunbookById = (runbookId: number) =>
  runbook.delete(`${runbookId}`);
