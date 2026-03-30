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
export const getAllRunbooks = async (runbookStatusId?: number) => {
  const query = runbookStatusId ? `?runbookStatusId=${runbookStatusId}` : "";
  return await axiosClient().get(`/runbook${query}`);
};
