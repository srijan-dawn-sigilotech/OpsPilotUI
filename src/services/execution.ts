import { axiosClient } from "./axios";

const executionApi = () =>
  axiosClient().create({
    baseURL: `${axiosClient().defaults.baseURL}/execution`,
  });

//   type completeTaskProp = {
//   taskStatus:string,
//   taskId: number,
//   feedbackOutput: string,
//   attachmentOutput?: string
// }

type completeGateProp = {
  status: string,
  gateId: number
}
type blockTaskProp ={
   taskId: 0,
   feedback: string
}

export const executionStart = async (id: string | number) => {
  return await executionApi().post(`/${id}/start`);
};

export const executionStop = async(id: string | number) => {
  return await executionApi().post(`/${id}/stop`);
}

export const startTask = async(taskId: string| number) =>{
    return await executionApi().post(`/start-task/${taskId}`)
}

// export const completeTask = async (data:completeTaskProp) => {
//     return await executionApi().post('/complete-task',data)
// }
export const completeTask = async (data: FormData) => {
  return await executionApi().post("/complete-task", data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

export const completeGate = async (data:completeGateProp) => {
    return await executionApi().post('/complete-gate',data)
}

export const pauseResumeRunbook = async (runbookId: string|number) => {
    return await executionApi().post(`/${runbookId}/pause`);
}

export const blockTask = async (data:blockTaskProp) => {
    return await executionApi().post('/block-task',data)
}

export const executionActiveTaskByID = async (taskid:number)=>{
  return await executionApi().post(`/activate-task/${taskid}`)
}
