import { axiosClient } from "./axios";

const gateApi = () => axiosClient().create({
  baseURL: `${axiosClient().defaults.baseURL}/gates`
});

type postRunbookGateType = {
  gateName: string | null,
  decisionMaker: string | null,
  stageId: number
}

type editGateByIdType = { 
  assignedToId: number | null;
  gateStatus : boolean | null,
  gateName : string | null,
  decisionMaker: string | null,
  stageId: number
}

export const getAllGates = async (runbookId: number) => {
  return await gateApi().get("", { params: { runbookId } });
}

export const postRunbookGate = async (data: postRunbookGateType) => {
  return await gateApi().post("", data);
}

export const editGateById = async (id: number , data: editGateByIdType) => {
  return await gateApi().put(String(id), data);
}

export const deleteGateById = async (id: number) => {
  return await gateApi().delete(String(id));
}
