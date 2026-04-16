import { axiosClient } from "./axios";

const taskApi = () => axiosClient().create({
  baseURL: `${axiosClient().defaults.baseURL}/tasks`
});

type postRunbookTaskType = {
  taskName: string,
  description: string | null,
  stageId: number,
  priority: null,
  duration: number | null,
  assignedToId: number
}

type editTaskByIdType = { 
  taskName: string;
  description: string;
  department: string;
  stageId: number;
  priority: string; 
  assignedToId: number;
  duration: number;
}

export const postRunbookTask = async (data: postRunbookTaskType) => {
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

export const editTaskById = async (id: number , data: editTaskByIdType) => {
  return await taskApi().put(String(id), data);
}

export const deleteTaskById = async (id: number) => {
  return await taskApi().delete(String(id));
}

export const getAllAssignedTasks = async (runbookId: number) => {
   return await taskApi().get("/my-tasks", { params: { runbookId } });
}
