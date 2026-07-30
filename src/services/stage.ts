import type {
  CreateStagePayload,
  UpdateStagePayload,
} from "../store/runbookStore";
import { api } from "./axios";

const stage = {
  get: (url = "", config?: object) => api.get(`stages/${url}`, config),
  post: (url = "", data?: unknown) => api.post(`stages/${url}`, data),
  put: (url: string, data?: unknown) => api.put(`stages/${url}`, data),
  delete: (url: string) => api.delete(`stages/${url}`),
};

export const postRunbookStage = (data: CreateStagePayload) =>
  stage.post("", data);

export const getAllStage = (runbookId: number) =>
  stage.get("", { params: { runbookId } });

export const editStageById = (id: number, data: UpdateStagePayload) =>
  stage.put(`${id}`, data);

export const deleteStageById = (id: number) =>
  stage.delete(`${id}`);
