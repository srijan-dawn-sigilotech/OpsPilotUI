import { api } from "./axios";

const execution = (url: string, data?: unknown, config?: object) =>
  api.post(`execution/${url}`, data, config);

type completeGateProp = {
  status: string;
  gateId: number;
}

type blockTaskProp = {
   taskId: 0;
   feedback: string;
}

export const executionStart = (id: string | number) =>
  execution(`${id}/start`);

export const executionStop = (id: string | number) =>
  execution(`${id}/stop`);

export const startTask = (taskId: string | number) =>
  execution(`start-task/${taskId}`);

export const completeTask = (data: FormData) =>
  execution("complete-task", data, {
    headers: { "Content-Type": "multipart/form-data" }
  });

export const completeGate = (data: completeGateProp) =>
  execution("complete-gate", data);

export const pauseResumeRunbook = (runbookId: string | number) =>
  execution(`${runbookId}/pause`);

export const blockTask = (data: blockTaskProp) =>
  execution("block-task", data);

export const executionActiveTaskByID = (taskId: number) =>
  execution(`activate-task/${taskId}`);
