import { axiosClient } from "./axios";

const simulationApi = () => axiosClient().create({
  baseURL: `${axiosClient().defaults.baseURL}/simulation`
});

export const getSimulateRunbooks = async () => {
  return await simulationApi().get("/my-tasks");
}

