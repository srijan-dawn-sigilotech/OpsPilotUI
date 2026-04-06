import { axiosClient } from "./axios";

export type createRunbookType = {
  startDate: string;
  estimatedEndDate: string;
  runbookName: string;
  description: string;
};

export const createRunbook = async (data: createRunbookType) => {
  return await axiosClient().post("/runbook", data);
};

export const countRunbooksByStatus = async () => {
  return await axiosClient().get("runbook/countRunbooksByStatus");
};

export const getAllRunbooks = async (runbookStatus?: string) => {
  const query = runbookStatus ? `?runbookStatus=${runbookStatus}` : "";
  return await axiosClient().get(`/runbook/filter${query}`);
};
