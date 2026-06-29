import { create } from "zustand";
import { getCommanderRegister, getUsersByCompanyId } from "../services/user";
import { meService } from "../services/login";
import type { Role } from "../constants/roles";
import {
  countRunbooksByStatus,
  getRunbookDetailsById,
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

export interface Gates {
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
  stages: any[]; 
  startDate: string;
}
type RunbookCounts = {
  ACTIVE?: number;
  COMPLETED?: number;
  DRAFT?: number;
  READY?: number;
  UPCOMING?: number;
};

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


  
  fetchUsers: () => Promise<void>;
  fetchCommender: () => Promise<void>;
  fetchRunbookDetails: (id: number) => Promise<void>;
  setTasks: (tasks:Tasks[]) => void;
  setGates: (gates:Gates[]) => void;
  setStages: (stages:Stages[]) => void;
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
  setGates: (gates) => set({ gates }),
  setStages: (stages) =>set({ stages }),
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
  

  snack: { open: false, message: "", isSuccess: false },

  setSnack: (message, isSuccess) =>
    set({ snack: { open: true, message, isSuccess } }),

  closeSnack: () =>
    set((state) => ({ snack: { ...state.snack, open: false } })),
 }));
