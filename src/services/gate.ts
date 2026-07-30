import { api } from "./axios";

const gate = {
  post: (url = "", data?: unknown) => api.post(`gate/${url}`, data),
  get: (url = "", config?: object) => api.get(`gate/${url}`, config),
  put: (url: string, data?: unknown) => api.put(`gate/${url}`, data),
  delete: (url: string) => api.delete(`gate/${url}`),
};

type postRunbookGateType = {
  gateName: string | null,
  decisionMaker: string | null,
  stageId: number
}

type editGateByIdType = { 
  assignedToId: number | null;
  gateStatus : string | null,
  gateName : string | null,
  decisionMaker: string | null,
  stageId: number
}

export const postRunbookGate = (data: postRunbookGateType) =>
  gate.post("", data);

export const getAllGates = (runbookId: number) =>
  gate.get("", { params: { runbookId } });

export const editGateById = (id: number , data: editGateByIdType) =>
  gate.put(`${id}`, data);

export const deleteGateById = (id: number) =>
  gate.delete(`${id}`);
