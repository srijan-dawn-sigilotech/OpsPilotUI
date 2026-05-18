import { axiosClient } from "./axios";

const activitylogApi = () =>
  axiosClient().create({
    baseURL: `${axiosClient().defaults.baseURL}/activity-logs`,
  });

export const getActivitylog = async (runbookId:number) => {
  return await activitylogApi().get(`/runbook/${runbookId}`);
}
