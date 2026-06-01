import { create } from "zustand";
import {
  getAllStage,
} from "../services/stage";

import {
  getAllTask,
  getSameDepartment as getSameDepartmentAPI,
  multipleUserAssign,
} from "../services/task";

import {
  getAllGates,
} from "../services/gate";

import { getCommanderRegister, getUsersByCompanyId } from "../services/user";
import { meService } from "../services/login";
import type { Role } from "../constants/roles";
import {
  countRunbooksByStatus,
  getRunbookDetailsById,
  // useRunbookTemplate as useRunbookTemplateAPI,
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

  // Stage Actions
  fetchStages: () => Promise<void>;

  // Task Actions
  // fetchTasks: () => Promise<void>;
  // getSameDepartment: (taskId: number) => Promise<void>;
  multipleUserAssign: (taskId: number) => Promise<boolean>;
  setTasks: (tasks:Tasks[]) => void;
  // Gate Actions
  fetchGates: () => Promise<void>;

  //schedule runbook
 
  // useRunbookTemplate: (runbookId: number) => Promise<void>;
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
  
  setTasks: (tasks) => set({ tasks }),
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
  

  // useRunbookTemplate: async (runbookId: number) => {
  //   try {
  //     await useRunbookTemplateAPI(runbookId);
  //     await get().fetchCounts();
  //     get().setSnack("Create Runbook successfully!", true);
  //   } catch (error) {
  //     console.error(error);
  //     get().setSnack("Failed to Create Runbook", false);
  //   }
  // },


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

  // ---------------- TASKS ----------------
  // fetchTasks: async () => {
  //   const runbookId = get().runbookId;
  //   if (!runbookId) return;
  //   try {
  //     const res = await getAllTask(runbookId);
  //     set({ tasks: res.data });
      
  //   } catch (error) {
  //     console.error(error);
  //   }
  // },

  //----------------User Assign---------------
  // getSameDepartment: async (taskId: number) => {
  //   try {
  //     await getSameDepartmentAPI(taskId);
  //   } catch (error) {
  //     console.error(error);
  //   }
  // },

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

  //snackbar code
  snack: { open: false, message: "", isSuccess: false },

  setSnack: (message, isSuccess) =>
    set({ snack: { open: true, message, isSuccess } }),

  closeSnack: () =>
    set((state) => ({ snack: { ...state.snack, open: false } })),
}));
