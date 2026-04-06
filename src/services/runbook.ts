import { axiosClient } from "./axios";

export type createRunbookType = {
  startDate: string;
  estimatedEndDate: string;
  runbookName: string;
  description: string;
};

export type postRunbookStageType={
  stageName: string,
  description: string,
  runbookId: number
}
export type getAllStageType={
  runbookId: number, 
  stageStatusId?: number
}

export type postRunbookTaskType={
  taskName:string,
  description:string,
  stageId:number,
  priority:string,
  duration:number,
  assignedToId:number
}

export type editStageByIdType={
  stageName:string,
  description:string,
  runbookId:number
}
export type editTaskByIdType={ 
  taskName: string;
  description: string;
  department: string;
  stageId: number;
  priority: string; 
  assignedToId: number;
  duration: number;
}


// runbook--------
export const createRunbook = async (data: createRunbookType) => {
  return await axiosClient().post("/runbook", data);
  return await axiosClient().post("/runbook", data);
};

export const countRunbooksByStatus = async () => {
  return await axiosClient().get("runbook/countRunbooksByStatus");
};

export const getAllRunbooks = async (runbookStatus?: string) => {
  const query = runbookStatus ? `?runbookStatus=${runbookStatus}` : "";
  return await axiosClient().get(`/runbook/filter${query}`);
};


export const getRunbookDetailsById=async (id:string|number) => {
  return await axiosClient().get(`/runbook/${id}`)
}

// Stage Crud-----------------
export const postRunbookStage=async(data: postRunbookStageType) => {
  return await axiosClient().post("/stage",data);
}

export const getAllStage = async (runbookId: number) => {
  return await axiosClient().get(`/stage/filter`, {
    params: { runbookId },
  });
};

export const editStageById = async (stageId: number , data:editStageByIdType) => {
  return await axiosClient().put(`/stage/${stageId}`,data)
}

export const deleteStageById = async (stageId: number) => {
  return await axiosClient().delete(`/stage/${stageId}`)
}
// Stage Crud-----------------


// Task crud------------------
export const postRunbookTask=async(data:postRunbookTaskType) => {
  return await axiosClient().post(`/task`,data)
}

export const getAllTask = async (runbookId: number) => {
  return await axiosClient().get('/task/filter',{params: { runbookId }})
}
export const editTaskById = async (taskId: number , data:editTaskByIdType) => {
  return await axiosClient().put(`/task/${taskId}`,data)
}
export const deleteTaskById = async (taskId: number) => {
  return await axiosClient().delete(`/task/${taskId}`)
}

// Task crud------------------

