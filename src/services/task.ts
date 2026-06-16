import { axiosClient } from "./axios";

const taskApi = () => axiosClient().create({
  baseURL: `${axiosClient().defaults.baseURL}/tasks`
});

type assignUserType = {
  taskId:number;
  assigneeId:number
}

// export const postRunbookTask = async (data: CreateTaskPayload) => {
//   return await taskApi().post("", data);
// }
export const postRunbookTask = async (data: FormData) => {
  return await taskApi().post("", data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

export const getAllTask = async (runbookId: number) => {
  return await taskApi().get("", { params: { runbookId } });
}

export const getAllTasksInsideAStage = async (runbookId: number, stageId: number) => {
  return await taskApi().get("", { params: { runbookId, stageId } });
}

export const getDependencyOptions = async (id: number | undefined) => {
  return await taskApi().get(`${id}/dependency-options`);
}

export const getTaskDetailsById = async (id: string | number) => {
  return await taskApi().get(String(id));
}



// export const editTaskById = async (id: number , data: UpdateTaskPayload) => {
//   return await taskApi().put(String(id), data);
// }
export const editTaskById = async (id: number, data: FormData) => {
  return await taskApi().put(String(id), data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

export const deleteTaskById = async (id: number) => {
  return await taskApi().delete(String(id));
}

export const getAllAssignedTasks = async (runbookId: number) => {
   return await taskApi().get("/my-tasks", { params: { runbookId } });
}

export const getSameDepartment = async (taskId: number) => {
  return await taskApi().get(`/${taskId}/same-department`)
}
export const multipleUserAssign = async (taskId: number) => {
  return await taskApi().patch(`/${taskId}/multiple-assign`)
}

export const assignUser = async (data:assignUserType ) =>{
  return await taskApi().patch("/assign-user",data)
}
