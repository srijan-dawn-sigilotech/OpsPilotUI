import { create } from "zustand";
import {
  getAllStage,
  postRunbookStage,
  editStageById,
  deleteStageById,
} from "../services/stage";

import {
  getAllTask,
  deleteTaskById,
  getSameDepartment as getSameDepartmentAPI,
  multipleUserAssign,
} from "../services/task";

import {
  getAllGates,
  postRunbookGate,
  editGateById,
  deleteGateById,
} from "../services/gate";

import { getCommanderRegister, getUsersByCompanyId } from "../services/user";
import { meService } from "../services/login";
import type { Role } from "../constants/roles";
import {
  countRunbooksByStatus,
  createRunbookTemplate as createRunbookTemplateAPI,
  deleteRunbookById,
  editRunbookById,
  getRunbookDetailsById,
  scheduleUpcomingRunbook,
  useRunbookTemplate as useRunbookTemplateAPI,
} from "../services/runbook";

type RunbookStatus = "ACTIVE" | "COMPLETED" | "DRAFT" | "READY" | "UPCOMING";
type TaskStatus = "IN_PROGRESS" | "BLOCKED" | "DONE" | "SKIPPED" | "FAILED";
interface Users {
  userId: number;
  email: string;
  username: string;
  roleName: Role;
}
interface Commander {
  userId: number;
  email: string;
  username: string;
  roleName: Role;
}

interface StageStatusInterface {
  statusId: number;
  statusName: RunbookStatus;
}
interface TaskStatusInterface {
  statusId: number;
  statusName: TaskStatus;
}
export interface Tasks {
  assignedToId: number;
  attachments: null;
  createdAt: string;
  createdById: number;
  deletedAt: null;
  department: string;
  dependencyId: null;
  dependencyTaskId: null;
  description: string;
  duration: number;
  estimatedDuration: number;
  isDeleted: boolean;
  modifiedAt: string;
  modifiedById: number;
  runbookId: number;
  simCompletedAt: null;
  simFeedback: null;
  simStatus: RunbookStatus;
  stageId: number;
  taskId: number;
  taskName: string;
  taskStatus: TaskStatusInterface;
}

interface Gates {
  approved: boolean;
  assignedToId: null;
  createdAt: string;
  createdById: number;
  decisionMaker: string;
  deletedAt: null;
  gateId: number;
  gateName: string;
  gateStatus: string;
  isDeleted: boolean;
  modifiedAt: string;
  modifiedById: null;
  runbookId: number;
  simStatus: string;
  stageId: number;
}

interface Stages {
  createdAt: string;
  createdById: number;
  deletedAt: null;
  isDeleted: boolean;
  modifiedAt: string;
  modifiedById: null;
  runbookId: number;
  simStatus: string;
  stageDescription: string;
  stageId: number;
  stageName: string;
  stageStatus: StageStatusInterface;
  stageStatusId: number;
}

export interface CreateStagePayload {
  stageName: string;
  description: string;
  runbookId: number | null;
}

export interface UpdateStagePayload extends CreateStagePayload {}

export interface CreateTaskPayload {
  taskName: string;
  description: string;
  stageId: number;
  duration: number;
  department: string;
  assignedToId: number | null;
  dependency: string | null;
  dependencyTaskId: number | null;
  files: null;
}

export interface UpdateTaskPayload extends CreateTaskPayload {}

interface CreateGatePayload {
  gateName: string;
  decisionMaker: string;
  stageId: number;
}

interface UpdateGatePayload extends CreateGatePayload {
  assignedToId: number;
  gateStatus: "LOCKED" | "ACTIVE" | "APPROVED" | "REJECTED" | string;
}

interface RunbookDataStatus {
  statusId: number;
  statusName: RunbookStatus;
}
interface RunbookData {
  createdAt: string;
  createdById: number;
  deletedAt: string | null;
  endDate: string | null;
  executionPaused: boolean;
  isDeleted: boolean;
  isSimulating: boolean;
  modifiedAt: string;
  modifiedById: number;
  runbookDescription: string;
  runbookId: number;
  runbookName: string;
  runbookStatus: RunbookDataStatus;
  runbookStatusId: number;
  stages: any[]; // You can replace 'any' with a Stage interface if needed
  startDate: string;
}
type RunbookCounts = {
  ACTIVE?: number;
  COMPLETED?: number;
  DRAFT?: number;
  READY?: number;
  UPCOMING?: number;
};
interface UpdateRunbookPayload {
  runbookStatus: RunbookStatus;
  runbookName: string;
  description: string;
}

// 1. Define specific types for your data (replace 'any' with your actual interfaces if available)
interface RunbookStore {
  users: Users[];
  commander: Commander[];
  stages: Stages[];
  tasks: Tasks[];
  gates: Gates[];

  runbookData: RunbookData | null;
  snack: { open: boolean; message: string; isSuccess: boolean };
  setSnack: (message: string, isSuccess: boolean) => void;
  closeSnack: () => void;

  runbookId: number | null;
  setRunbookIds: (id: number) => void;
  runbookCounts: RunbookCounts;
  selectedFilterStatus: RunbookStatus;
  setSelectedFilterStatus: (status: RunbookStatus) => void;


  // User Actions
  fetchUsers: () => Promise<void>;
  fetchCommender: () => Promise<void>;
  //Runbook fetch
  fetchRunbookDetails: (id: number) => Promise<void>;

  //runbook Actions
  updateRunbook: (
    runbookId: number,
    payload: UpdateRunbookPayload,
  ) => Promise<boolean>;
  deleteRunbook: (runbookId: number) => Promise<boolean>;

  // Stage Actions
  fetchStages: () => Promise<void>;
  createStage: (payload: CreateStagePayload) => Promise<boolean>;
  updateStage: (
    stageId: number,
    payload: UpdateStagePayload,
  ) => Promise<boolean>;
  deleteStage: (stageId: number) => Promise<boolean>;

  // Task Actions
  fetchTasks: () => Promise<void>;
  //createTask: (payload: CreateTaskPayload) => Promise<boolean>;
  //updateTask: (taskId: number, payload: UpdateTaskPayload) => Promise<boolean>;
  deleteTask: (taskId: number) => Promise<boolean>;
  getSameDepartment: (taskId: number) => Promise<void>;
  multipleUserAssign: (taskId: number) => Promise<boolean>;

  // Gate Actions
  fetchGates: () => Promise<void>;
  createGate: (payload: CreateGatePayload) => Promise<boolean>;
  updateGate: (gateId: number, payload: UpdateGatePayload) => Promise<boolean>;
  deleteGate: (gateId: number) => Promise<boolean>;

  //schedule runbook
  scheduleRunbook: (payload: any) => Promise<boolean>;
  useRunbookTemplate: (runbookId: number) => Promise<void>;
  createRunbookTemplate: (runbookId: number) => Promise<void>;
  fetchCounts: () => Promise<void>;
}

// 2. Implementation
export const useRunbookStore = create<RunbookStore>((set, get) => ({
  users: [],
  commander: [],
  stages: [],
  tasks: [],
  gates: [],
  runbookData: null,

  runbookId: null,
  setRunbookIds: (id: number) => set({ runbookId: id }),
  runbookCounts: {},
  // ---------------- USERS ----------------
  fetchUsers: async () => {
    try {
      const meRes = await meService();
      const companyId = meRes.data.user.company.companyId;
      const usersRes = await getUsersByCompanyId(companyId);
      set({ users: usersRes.data });
    } catch (error) {
      console.error("Failed to fetch users:", error);
    }
  },
  fetchCommender: async () => {
    try {
      const commanderRes = await getCommanderRegister();
      set({ commander: commanderRes.data });
    } catch (error) {
      console.error("Failed to fetch commander:", error);
    }
  },

  //-----------------Runbook----------------
  fetchRunbookDetails: async (id: number) => {
    if (!id) return;
    try {
      set({ runbookId: id });
      const response = await getRunbookDetailsById(id);
      set({ runbookData: response.data });
      // const { fetchStages, fetchTasks, fetchGates, fetchUsers } = get();
      // await Promise.all([
      //   fetchStages(),
      //   fetchTasks(),
      //   fetchGates(),
      //   fetchUsers()
      // ]);
    } catch (error) {
      console.error("Failed to fetch runbook details:", error);
    }
  },

  fetchCounts: async () => {
    try {
      const res = await countRunbooksByStatus();
      set({ runbookCounts: res?.data || {} });
    } catch (error) {
      console.error("Failed to fetch runbook counts:", error);
    }
  },
  selectedFilterStatus: "ACTIVE",

  setSelectedFilterStatus: (status) =>
    set(() => ({
      selectedFilterStatus: status,
    })),
  //-------------schedule Runbook-----------------
  scheduleRunbook: async (payload: any) => {
    try {
      await scheduleUpcomingRunbook(payload);
      get().setSnack("Schedule Runbook successfully!", true);
      return true;
    } catch (error: any) {
      console.error("Schedule failed:", error);
      const message =
        error?.response?.data?.message || "Failed to schedule runbook";
      get().setSnack(message, false);
      return false;
    }
  },

  useRunbookTemplate: async (runbookId: number) => {
    try {
      await useRunbookTemplateAPI(runbookId);
      await get().fetchCounts();
      get().setSnack("Create Runbook successfully!", true);
    } catch (error) {
      console.error(error);
      get().setSnack("Failed to Create Runbook", false);
    }
  },
  createRunbookTemplate: async (runbookId: number) => {
    try {
      await createRunbookTemplateAPI(runbookId);
      get().setSnack("Use as template successfully!", true);
    } catch (error) {
      console.error(error);
      get().setSnack("Failed to use as template", false);
    }
  },

  updateRunbook: async (runbookId: number, payload: UpdateRunbookPayload) => {
    try {
      await editRunbookById(runbookId, payload);
      get().setSnack("Runbook edited successfully!", true);
      return true;
    } catch (error) {
      console.error(error);
      get().setSnack("Runbook edited failed!", false);
      return false;
    }
  },
  deleteRunbook: async (runbookId: number) => {
    try {
      await deleteRunbookById(runbookId);
      get().setSnack("Runbook Deleted successfully!", true);
      return true;
    } catch (error) {
      console.error(error);
      get().setSnack("Runbook deleted failed!", false);
      return false;
    }
  },

  // ---------------- STAGES ----------------
  fetchStages: async () => {
    const runbookId = get().runbookId;

    if (!runbookId) return;

    try {
      const res = await getAllStage(runbookId);
      set({ stages: res.data });
    } catch (error) {
      console.error(error);
    }
  },

  createStage: async (payload: CreateStagePayload) => {
    try {
      await postRunbookStage(payload);
      await get().fetchStages();
      get().setSnack("Stage created successfully!", true);
      return true;
    } catch (error) {
      console.error(error);
      get().setSnack("Failed to create stage", false);
      return false;
    }
  },

  updateStage: async (stageId: number, payload: UpdateStagePayload) => {
    try {
      await editStageById(stageId, payload);
      await get().fetchStages();
      get().setSnack("Stage Updated successfully!", true);
      return true;
    } catch (error) {
      console.error(error);
      get().setSnack("Failed to Update stage", false);
      return false;
    }
  },

  deleteStage: async (stageId: number) => {
    const runbookId = get().runbookId;
    if (!stageId || !runbookId) return false;
    if (!stageId || !runbookId) return false;
    try {
      await deleteStageById(stageId);
      await get().fetchStages();
      await get().fetchTasks();
      await get().fetchGates();
      get().setSnack("Stage deleted successfully!", true);
      return true;
    } catch (error) {
      console.error(error);
      get().setSnack("Failed to delete stage", false);
      return false;
    }
  },

  // ---------------- TASKS ----------------
  fetchTasks: async () => {
    const runbookId = get().runbookId;
    if (!runbookId) return;
    try {
      const res = await getAllTask(runbookId);
      set({ tasks: res.data });
    } catch (error) {
      console.error(error);
    }
  },

  // createTask: async (payload: CreateTaskPayload) => {
  //   try {
  //     await postRunbookTask(payload);
  //     await get().fetchTasks();
  //     await get().fetchGates();
  //     get().setSnack("Task created successfully!", true);
  //     return true;
  //   } catch (error) {
  //     console.error(error);
  //     get().setSnack("Failed to create task", false);
  //     return false;
  //   }
  // },

  // updateTask: async (taskId: number, payload: UpdateTaskPayload) => {
  //   try {
  //     await editTaskById(taskId, payload);
  //     await get().fetchTasks();
  //     get().setSnack("Task updated successfully!", true);
  //     return true;
  //   } catch (error) {
  //     console.error(error);
  //     get().setSnack("Failed to update task", false);
  //     return false;
  //   }
  // },

  deleteTask: async (taskId: number) => {
    const runbookId = get().runbookId;
    if (!taskId || !runbookId) return false;
    if (!taskId || !runbookId) return false;
    try {
      await deleteTaskById(taskId);
      await get().fetchTasks();
      await get().fetchGates();
      get().setSnack("Task deleted successfully", true);
      return true;
    } catch (error) {
      console.error(error);
      get().setSnack("Failed to delete task", false);
      return false;
    }
  },

  //----------------User Assign---------------
  getSameDepartment: async (taskId: number) => {
    try {
      await getSameDepartmentAPI(taskId);
    } catch (error) {
      console.error(error);
    }
  },
  multipleUserAssign: async (taskId: number) => {
    if (!taskId) return false;
    try {
      await multipleUserAssign(taskId);
      get().setSnack("Assigned user successfully", true);
      return true;
    } catch (error) {
      get().setSnack("Failed to assign user", true);
      return false;
    }
  },

  // ---------------- GATES ----------------
  fetchGates: async () => {
    const runbookId = get().runbookId;
    if (!runbookId) return;
    try {
      const res = await getAllGates(runbookId);
      set({ gates: res.data });
    } catch (error) {
      console.error(error);
    }
  },

  createGate: async (payload: CreateGatePayload) => {
    try {
      await postRunbookGate(payload);
      await get().fetchTasks();
      await get().fetchGates();
      get().setSnack("Gate created successfully!", true);
      return true;
    } catch (error) {
      console.error(error);
      get().setSnack("Failed to create gate", false);
      return false;
    }
  },

  updateGate: async (gateId: number, payload: UpdateGatePayload) => {
    try {
      await editGateById(gateId, payload);
      await get().fetchTasks();
      await get().fetchGates();
      get().setSnack("Gate updated successfully!", true);
      return true;
    } catch (error) {
      console.error(error);
      get().setSnack("Failed to update gate!", false);
      return false;
    }
  },

  deleteGate: async (gateId: number) => {
    const runbookId = get().runbookId;
    if (!gateId || !runbookId) return false;
    if (!gateId || !runbookId) return false;
    try {
      await deleteGateById(gateId);
      await get().fetchTasks();
      await get().fetchGates();
      get().setSnack("Gate deleted successfully!", true);
      return true;
    } catch (error) {
      console.error(error);
      get().setSnack("Failed to delete gate", false);
      return false;
    }
  },
  //snackbar code
  snack: { open: false, message: "", isSuccess: false },

  setSnack: (message, isSuccess) =>
    set({ snack: { open: true, message, isSuccess } }),

  closeSnack: () =>
    set((state) => ({ snack: { ...state.snack, open: false } })),
}));
