import { create } from "zustand";
import {
  getAllStage,
  postRunbookStage,
  editStageById,
  deleteStageById,
} from "../services/stage";

import {
  getAllTask,
  postRunbookTask,
  editTaskById,
  deleteTaskById,
} from "../services/task";

import {
  getAllGates,
  postRunbookGate,
  editGateById,
  deleteGateById,
} from "../services/gate";

import { getUsersByCompanyId } from "../services/user";
import { meService } from "../services/login";
import type { Role } from "../constants/roles";

interface Users {
  userId: number;
  email: string;
  username: string;
  roleName: Role;
}

// 1. Define specific types for your data (replace 'any' with your actual interfaces if available)
interface RunbookStore {
  users: Users[];
  stages: any[];
  tasks: any[];
  gates: any[];

  runbookId: number | null;
  setRunbookIds: (id: number) => void ,

  

  // User Actions
  fetchUsers: () => Promise<void>;

  // Stage Actions
  fetchStages: () => Promise<void>;
  createStage: (payload: any) => Promise<void>;
  updateStage: (stageId: number, payload: any) => Promise<void>;
  deleteStage: (stageId: number) => Promise<void>;

  // Task Actions
  fetchTasks: () => Promise<void>;
  createTask: (payload: any) => Promise<void>;
  updateTask: (taskId: number, payload: any) => Promise<void>;
  deleteTask: (taskId: number) => Promise<void>;

  // Gate Actions
  fetchGates: () => Promise<void>;
  createGate: (payload: any) => Promise<void>;
  updateGate: (gateId: number, payload: any) => Promise<void>;
  deleteGate: (gateId: number) => Promise<void>;
}

// 2. Implementation
export const useRunbookStore = create<RunbookStore>((set, get) => ({
  users: [],
  stages:[],
  tasks: [],
  gates: [],

  runbookId: null,
   setRunbookIds: (id: number) => set({ runbookId: id}),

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

  // ---------------- STAGES ----------------
  fetchStages: async () => {
    const runbookId = get().runbookId;

    if(!runbookId) return;

    try {
      const res = await getAllStage(runbookId);
      set({ stages: res.data });
    } catch (error) {
      console.error(error);
    }
  },

  createStage: async (payload: any) => {
    try {
      await postRunbookStage(payload);
      await get().fetchStages();
    } catch (error) {
      console.error(error);
    }
  },

  updateStage: async (stageId: number, payload: any) => {
    try {
      await editStageById(stageId, payload);
      await get().fetchStages();
    } catch (error) {
      console.error(error);
    }
  },

  deleteStage: async (stageId: number) => {
     const runbookId = get().runbookId;
     
    if(!stageId || !runbookId) return;
    try {
      await deleteStageById(stageId);
      await get().fetchStages();
      await get().fetchTasks();
      await get().fetchGates();
    } catch (error) {
      console.error(error);
    }
  },

  // ---------------- TASKS ----------------
  fetchTasks: async () => {
    const runbookId = get().runbookId;
    if(!runbookId) return;
    try {
      const res = await getAllTask(runbookId);
      set({ tasks: res.data });
    } catch (error) {
      console.error(error);
    }
  },

  createTask: async (payload: any) => {
    try {
      await postRunbookTask(payload);
      await get().fetchTasks();
      await get().fetchGates();
    } catch (error) {
      console.error(error);
    }
  },

  updateTask: async (taskId: number, payload: any) => {
    try {
      await editTaskById(taskId, payload);
      await get().fetchTasks();
    } catch (error) {
      console.error(error);
    }
  },

  deleteTask: async (taskId: number) => {
     const runbookId = get().runbookId;
    if(!taskId || !runbookId) return;
    try {
      await deleteTaskById(taskId);
      await get().fetchTasks();
      await get().fetchGates();
    } catch (error) {
      console.error(error);
    }
  },

  // ---------------- GATES ----------------
  fetchGates: async () => {
     const runbookId = get().runbookId;
    if(!runbookId) return;
    try {
      const res = await getAllGates(runbookId);
      set({ gates: res.data });
    } catch (error) {
      console.error(error);
    }
  },

  createGate: async (payload: any) => {
    try {
      await postRunbookGate(payload);
      await get().fetchTasks();
      await get().fetchGates();
    } catch (error) {
      console.error(error);
    }
  },

  updateGate: async (gateId: number, payload: any) => {
    try {
      await editGateById(gateId, payload);
      await get().fetchTasks();
      await get().fetchGates();
    } catch (error) {
      console.error(error);
    }
  },

  deleteGate: async (gateId: number) => {
     const runbookId = get().runbookId;
    if(!gateId || !runbookId) return;
    try {
      await deleteGateById(gateId);
      await get().fetchTasks();
      await get().fetchGates();
    } catch (error) {
      console.error(error);
    }
  },
}));
