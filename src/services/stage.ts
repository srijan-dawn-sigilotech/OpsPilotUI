import type { CreateStagePayload, UpdateStagePayload } from "../store/runbookStore";
import { axiosClient } from "./axios";

const stageApi = () => axiosClient().create({
  baseURL: `${axiosClient().defaults.baseURL}/stages`
});


export const postRunbookStage = async (data: CreateStagePayload) => {
  return await stageApi().post("", data);
}

export const getAllStage = async (runbookId: number) => {
  return await stageApi().get("", { params: { runbookId } });
}

export const editStageById = async (id: number , data: UpdateStagePayload) => {
  return await stageApi().put(String(id), data);
}

export const deleteStageById = async (id: number) => {
  return await stageApi().delete(String(id));
}
