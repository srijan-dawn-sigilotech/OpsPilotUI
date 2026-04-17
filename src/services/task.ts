import type { CreateTaskPayload, UpdateTaskPayload } from "../store/runbookStore";
import { axiosClient } from "./axios";

const taskApi = () => axiosClient().create({
  baseURL: `${axiosClient().defaults.baseURL}/tasks`
});


export const postRunbookTask = async (data: CreateTaskPayload) => {
  return await taskApi().post("", data);
}

export const getAllTask = async (runbookId: number) => {
  return await taskApi().get("", { params: { runbookId } });
}

export const getAllTaskInsideAStage = async (runbookId: number, stageId: number) => {
  return await taskApi().get("", { params: { runbookId, stageId } });
}

export const getTaskDetailsById = async (id: string | number) => {
  return await taskApi().get(String(id));
}

export const editTaskById = async (id: number , data: UpdateTaskPayload) => {
  return await taskApi().put(String(id), data);
}

export const deleteTaskById = async (id: number) => {
  return await taskApi().delete(String(id));
}

export const getAllAssignedTasks = async (runbookId: number) => {
   return await taskApi().get("/my-tasks", { params: { runbookId } });
}
