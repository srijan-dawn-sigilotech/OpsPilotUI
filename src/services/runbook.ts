import { axiosClient } from "./axios";

const runbookApi = () => axiosClient().create({
  baseURL: `${axiosClient().defaults.baseURL}/runbooks`
});

type createRunbookType = {
  startDate: string | null;
  runbookName: string;
  description: string | null;
}

type scheduleUpcomingRunbookType = {
  startDate: string | null,
  runbookId: number | null
}
type editRunbookByIdType = {
  runbookStatus: string;
  runbookName: string;
  description: string;
}

export const createRunbook = async (data: createRunbookType) => {
  return await runbookApi().post("", data);
}

export const getAllRunbooks = async (status?: string) => {
  return await runbookApi().get("", {
    params: status ? { status: status.toLowerCase() } : {} });
}

export const scheduleUpcomingRunbook = async (data: scheduleUpcomingRunbookType) => {
  return await runbookApi().post("/schedule", data);
}

export const countRunbooksByStatus = async () => {
  return await runbookApi().get("/status-count");
}

export const getRunbookDetailsById=async (id:string|number) => {
  return await runbookApi().get(`${id}`)
}

export const getAssignedRunbooks = async (status?: string) =>{
 return await runbookApi().get("/assigned-runbooks", {
    params: status ? { status: status.toLowerCase() } : {} });
}

export const publishRunbook = async (runbookId: number) => {
  return await runbookApi().patch(`${runbookId}/publish`);
}
export const getRunbookTemplates = async () => {
  return await runbookApi().get("/get-templates");
}
export const createRunbookTemplate = async (runbookId:number) => {
  return await runbookApi().patch(`/${runbookId}/create-template`);
}


export const useRunbookTemplate = async (runbookId:number) => {
  return await runbookApi().patch(`/${runbookId}/use-template`);
}

export const editRunbookById = async (runbookId: number , data: editRunbookByIdType) => {
  return await runbookApi().put(`/${runbookId}`, data);
}

export const deleteRunbookById = async (runbookId: number) => {
  return await runbookApi().delete(`/${runbookId}`)
}



