import { axiosClient } from "./axios";

const simulationApi = () => axiosClient().create({
  baseURL: `${axiosClient().defaults.baseURL}/simulation`
});

type postCompleteTaskType = {
  taskId: number,
  feedback: string,
}

type postCompleteGateType = {
  taskId: number,
  status: string,
}

export const getSimulateRunbooks = async () => {
  return await simulationApi().get("/my-tasks");
}

export const completeTaskSimulation = async (data: postCompleteTaskType) => {
  return await simulationApi().post("/complete-task", data)
}

export const completeGateSimulation = async (data: postCompleteGateType) => {
  return await simulationApi().post("/complete-gate", data)
}
 