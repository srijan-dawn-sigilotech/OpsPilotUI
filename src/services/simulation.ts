import { api } from "./axios";

const simulation = {
  get: (url = "", config?: object) => api.get(`simulation/${url}`, config),
  post: (url: string, data?: unknown) => api.post(`simulation/${url}`, data),
};

type PostCompleteTaskType = {
  taskId: number,
  feedback: string,
};

type PostCompleteGateType = {
  gateId: number,
  status: string,
};

export const getSimulateRunbooks = () =>
  simulation.get("my-tasks");

export const startSimulation = (id: string | number) =>
  simulation.post(`${id}/start`);

export const stopSimulation = (id: string | number) =>
  simulation.post(`${id}/stop`);

export const completeTaskSimulation = (data: PostCompleteTaskType) =>
  simulation.post("complete-task", data);

export const completeGateSimulation = (data: PostCompleteGateType) =>
  simulation.post("complete-gate", data);
