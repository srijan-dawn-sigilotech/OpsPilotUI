import { axiosClient } from "./axios";

const runbookApi = () => axiosClient().create({
  baseURL: `${axiosClient().defaults.baseURL}/runbooks`
});

type createRunbookType = {
  startDate: string | null;
  runbookName: string;
  description: string | null;
}

type updateRunbookStatusType = {
  status: string | null,
  runbookId: number | null
}

type scheduleUpcomingRunbookType = {
  startDate: string | null,
  runbookId: number | null
}

export const createRunbook = async (data: createRunbookType) => {
  return await runbookApi().post("", data);
}

export const getAllRunbooks = async (status?: string) => {
  return await runbookApi().get("", {
    params: status ? { status: status.toLowerCase() } : {} });
}

export const scheduleUpcomingRunbook = async (data: scheduleUpcomingRunbookType) => {
  return await runbookApi().patch("/schedule", data);
}

export const updateRunbookStatus = async (data: updateRunbookStatusType) => {
  return await runbookApi().patch("/status", data);
}

export const countRunbooksByStatus = async () => {
  return await runbookApi().get("/status-count");
}

export const getRunbookDetailsById = async (id: string | number) => {
  return await runbookApi().get(String(id));
}

export const updateRunbook = async (id: string | number) => {
  return await runbookApi().put(String(id));
}

export const deleteRunbook = async (id: string | number) => {
  return await runbookApi().delete(String(id));
}
