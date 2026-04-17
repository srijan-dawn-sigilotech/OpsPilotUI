import { axiosClient } from "./axios";

const simulationApi = () => axiosClient().create({
  baseURL: `${axiosClient().defaults.baseURL}/simulation`
});

type postCompleteTaskType = {
  taskId: number,
  feedback: string,
}

type postCompleteGateType = {
  gateId: number,
  status: string,
}

export const getSimulateRunbooks = async () => {
  return await simulationApi().get("/my-tasks");
}
export const startSimulation = async (id:string|number) => {
  return await simulationApi().post(`/${id}/start`);
}
export const stopSimulation = async (id:string|number) => {
  return await simulationApi().post(`/${id}/stop`);
}
export const completeTaskSimulation = async (data: postCompleteTaskType) => {
  return await simulationApi().post("/complete-task", data)
}

export const completeGateSimulation = async (data: postCompleteGateType) => {
  return await simulationApi().post("/complete-gate", data)
}
