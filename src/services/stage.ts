import { axiosClient } from "./axios";

const stageApi = () => axiosClient().create({
  baseURL: `${axiosClient().defaults.baseURL}/stages`
});

type postRunbookStageType={
  stageName: string,
  description: string,
  runbookId: number
}

type editStageByIdType={
  stageName: string,
  description: string,
  runbookId: number
}

export const postRunbookStage = async (data: postRunbookStageType) => {
  return await stageApi().post("", data);
}

export const getAllStage = async (runbookId: number) => {
  return await stageApi().get("", { params: { runbookId } });
}

export const editStageById = async (id: number , data: editStageByIdType) => {
  return await stageApi().put(String(id), data);
}

export const deleteStageById = async (id: number) => {
  return await stageApi().delete(String(id));
}
