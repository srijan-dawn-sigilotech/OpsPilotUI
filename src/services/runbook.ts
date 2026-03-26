import { axiosClient } from "./axios";

export type createRunbookType = {
  startDate: string;
  estimatedEndDate: string;
  runbookName: string;
  description: string;
};

export const createRunbook = async (data: createRunbookType) => {
  return await axiosClient().post("/runbooks", data);
};
export const getAllRunbooks = async () => {
  return await axiosClient().get(`/runbooks`);
};
