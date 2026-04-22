import { Box, Chip, Divider, Paper, Typography } from "@mui/material";
import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { RunbookHeader } from "../../../components/UI/RunbookHeader";
import { getAllAssignedTasks, getTaskDetailsById } from "../../../services/task";
import { meService } from "../../../services/login";
import { getUsersByCompanyId } from "../../../services/user";
import type { User } from "../../UserOnbording";
import TaskDetailsPage from "./FeedbackForm";

type Runbook = {
  runbookId: number;
  runbookName: string;
  runbookDescription: string;
  description?: string;
  runbookStatus: {
    statusName: string;
  };
  stages?: Array<{
    stageId: number;
    stageName?: string;
    tasks?: Array<{ taskId: number }>;
  }>;
};

export const MyTaskStepDetails = () => {
  const { id, taskId } = useParams<{ id: string; taskId: string }>();
  const [searchParams] = useSearchParams();
  const isSimulation = searchParams.get("simulate") === "true";

  const navigate = useNavigate();

  const [runbookData, setRunbookData] = useState<Runbook | null>(null);
  const [task, setTask] = useState<any | null>(null);
  const [simTask, setSimTask] = useState<any | null>(null);
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const meRes = await meService();
        const companyId = meRes.data.user.company.companyId;
        const usersRes = await getUsersByCompanyId(companyId);
        setUsers(usersRes.data);
      } catch (error) {
        console.error("Failed to fetch users:", error);
        setUsers([]);
      }
    };

    fetchUsers();
  }, []);

  useEffect(() => {
    const fetchRunbook = async () => {
      if (!id) return;
      try {
        const response = await getAllAssignedTasks(Number(id));
        setRunbookData(response.data);
      } catch (error) {
        console.error("Failed to fetch runbook details:", error);
        setRunbookData(null);
      }
    };

    fetchRunbook();
  }, [id]);

  useEffect(() => {
    const fetchTask = async () => {
      if (!taskId) return;
      try {
        const response = await getTaskDetailsById(taskId);
        setTask(response.data);
      } catch (error) {
        console.error("Failed to fetch task details:", error);
        setTask(null);
      }
    };

    if (!isSimulation) fetchTask();
  }, [taskId, isSimulation]);

  const refreshSimulation = async () => {
    if (!id || !taskId) return;
    try {
      const response = await getAllAssignedTasks(Number(id));
      setRunbookData(response.data);
    } catch (error) {
      console.error("Failed to refresh simulation runbook:", error);
    }
  };

  useEffect(() => {
    const resolveSimTask = async () => {
      if (!isSimulation) return;
      if (!id || !taskId) return;
      try {
        const response = await getAllAssignedTasks(Number(id));
        const payload = response.data as Runbook | undefined;
        setRunbookData(payload ?? null);

        const taskIdNum = Number(taskId);
        const stages = payload?.stages ?? [];
        for (const stage of stages) {
          const found = stage?.tasks?.find((t: any) => Number(t.taskId) === taskIdNum);
          if (found) {
            setSimTask(found);
            return;
          }
        }

        setSimTask(null);
      } catch (error) {
        console.error("Failed to fetch simulation task:", error);
        setSimTask(null);
      }
    };

    resolveSimTask();
  }, [id, taskId, isSimulation]);

  const assignedUserLabel = useMemo(() => {
    const assignedToId = task?.assignedToId ?? task?.assignedTo?.userId ?? task?.assignedTo;
    if (assignedToId == null) return "-";
    const match = users?.find((u: any) => String(u.userId) === String(assignedToId));
    return match?.username ?? "-";
  }, [task?.assignedTo, task?.assignedToId, users]);

  const attachmentsLabel = useMemo(() => {
    const raw = task?.attachments ?? simTask?.attachments;
    if (raw == null) return "-";
    if (Array.isArray(raw)) return raw.filter(Boolean).join(", ") || "-";
    const s = String(raw).trim();
    return s || "-";
  }, [simTask?.attachments, task?.attachments]);

  const mergedSimTask = useMemo(() => {
    if (!isSimulation) return null;
    const base = simTask ?? {};
    return {
      taskId: Number(base.taskId ?? taskId),
      taskName: base.taskName ?? task?.taskName ?? "",
      description: base.description ?? task?.description ?? "",
      department: base.department ?? task?.department ?? "",
      duration: base.duration ?? task?.duration ?? 0,
      attachments: base.attachments ?? task?.attachments ?? "",
      desiredOutput:base.desiredOutput ?? task?.desiredOutput ?? "",
      simStatus: base.simStatus,
      simFeedback: base.simFeedback,
      simCompletedAt: base.simCompletedAt,
    };
  }, [isSimulation, simTask, task, taskId]);

  const statusChipSx = (statusName: string) => {
    const key = String(statusName || "").toUpperCase();
    if (key === "ACTIVE" || key === "RUNNING") {
      return { backgroundColor: "#DBFCE7", color: "#1B5E20", fontWeight: 600 };
    }
    if (key === "COMPLETED" || key === "DONE") {
      return { backgroundColor: "#E8F0FF", color: "#0263a1", fontWeight: 600 };
    }
    return { fontWeight: 600 };
  };

  return (
    <>
      {runbookData && (
        <RunbookHeader
          runbookId={id}
          title={runbookData.runbookName}
          status={isSimulation ? "Ready" : runbookData.runbookStatus.statusName}
          description={runbookData.description}
          onBack={() => navigate(-1)}
          isSimulation={isSimulation}
        />
      )}
      <Box sx={{ p: 2 }}>
        {isSimulation ? (
          mergedSimTask ? (
            <TaskDetailsPage task={mergedSimTask} refresh={refreshSimulation} />
          ) : (
            <Paper sx={{ p: 3, borderRadius: 3 }}>
              <Typography variant="h6" fontWeight={700}>
                Task not found
              </Typography>
            </Paper>
          )
        ) : (
          <Paper sx={{ p: 3, borderRadius: 3 }}>
            <Typography variant="h5" fontWeight={700}>
              {task?.taskName || "-"}
            </Typography>

            <Typography color="text.secondary" mt={1}>
              {task?.description || "No description"}
            </Typography>

            <Divider sx={{ my: 2 }} />

            <Box display="grid" gap={1}>
              <Typography>
                <b>Department:</b> {task?.department || "-"}
              </Typography>
              <Typography>
                <b>Duration:</b> {task?.duration ?? "-"}{" "}
                {task?.duration != null ? "min" : ""}
              </Typography>
              <Typography>
                <b>Attachments:</b> {attachmentsLabel}
              </Typography>
              <Typography>
                <b>Assigned User:</b> {assignedUserLabel}
              </Typography>
              <Typography>
                <b>Dependency:</b> {task?.dependency?.dependencyName || "-"}
              </Typography>

              <Box display="flex" gap={1} alignItems="center">
                <Typography>
                  <b>Status:</b>
                </Typography>
                <Chip
                  label={task?.taskStatus?.statusName || "-"}
                  sx={statusChipSx(task?.taskStatus?.statusName)}
                />
              </Box>
            </Box>
          </Paper>
        )}
      </Box>
    </>
  );
};
