import { api } from "./axios";
export const getActivitylog = (runbookId: number) =>
  api.get(`activity-logs/runbook/${runbookId}`);