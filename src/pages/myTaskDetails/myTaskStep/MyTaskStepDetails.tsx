import {
  Box,
  Button,
  Divider,
  FormControl,
  FormHelperText,
  InputLabel,
  MenuItem,
  Select,
  Typography,
} from "@mui/material";
import {
  FormInputNumberV2,
  FormInputSelectV2,
  FormInputTextV2,
} from "../../../components/UI/InputFields";
import { Controller, useForm, useWatch } from "react-hook-form";
import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import {
  getAllTaskInsideAStage,
  getTaskDetailsById,
} from "../../../services/task";

export const ROLES = {
  ADMIN: "ADMIN",
  COMMANDER: "COMMANDER",
  OPERATOR: "OPERATOR",
  MANAGER: "MANAGER",
} as const;

export const PRIORITY = {
  LOW: "LOW",
  MEDIUM: "MEDIUM",
  HIGH: "HIGH",
  CRITICAL: "CRITICAL",
} as const;

const typeMenu = ["confirm", "upload", "none"];

export const DEPENDENCY_TYPES = {
  FINISH_TO_START: "FINISH TO START",
  START_TO_START: "START TO START",
  START_TO_FINISH: "START TO FINISH",
  FINISH_TO_FINISH: "FINISH TO FINISH",
} as const;

const normalizeDependencyType = (value: any) => {
  if (!value) return "";

  if (typeof value === "object") {
    const candidate =
      (value as any)?.value ??
      (value as any)?.name ??
      (value as any)?.dependencyType ??
      (value as any)?.taskDependencyType ??
      (value as any)?.dependency ??
      (value as any)?.type ??
      "";

    if (candidate) return normalizeDependencyType(candidate);
    return "";
  }

  return String(value)
    .trim()
    .replace(/_/g, " ")
    .replace(/\s+/g, " ")
    .toUpperCase();
};

type RunbookAddTaskFormProp = {
  onClose: () => void;
  stageId: number;

  IsEdit: boolean;
  TaskDetails?: {
    taskId?: number;
    taskName?: string;
    department?: string;
    priority?: string;
    duration?: number | string;
    description?: string;
    assignedToId?: number;
    attachments?: string;
    dependency?: string | null;
    dependencyTaskId?: number | null;
  };

  onPostTasks?: (payload: any) => Promise<void>;

  users: any[];
};

export default function MyTaskStepDetails({
  users,
  onClose,
  stageId,
  IsEdit,
  TaskDetails,
}: RunbookAddTaskFormProp) {
  const params = useParams();
  const runbookIdFromRoute = Number(
    (params as any)?.runbookId ?? (params as any)?.id,
  );
  const { control, setValue, reset } = useForm<any>({
    defaultValues: {
      taskId: TaskDetails?.taskId,
      Name: TaskDetails?.taskName || "",
      Description: TaskDetails?.description || "",
      Department: TaskDetails?.department || "",
      estimatedDuration: TaskDetails?.duration || 0,
      assignedTo:
        TaskDetails?.assignedToId != null
          ? String(TaskDetails.assignedToId)
          : "",
      dependencyType: "",
      dependencyTaskId: "",
    },
  });

  const assignedToMenu = useMemo(
    () =>
      users?.map((user: any) => ({
        label: user.username,
        value: String(user.userId),
      })) || [],
    [users],
  );

  const [dependencyTasks, setDependencyTasks] = useState<
    Array<{ taskId: number; taskName?: string; stageId?: number }>
  >([]);

  const dependencyType = useWatch({ control, name: "dependencyType" });

  const dependencyTypeOptions = useMemo(() => {
    return ["No dependency", ...Object.values(DEPENDENCY_TYPES)];
  }, []);

  useEffect(() => {
    if (
      !dependencyType ||
      normalizeDependencyType(dependencyType) === "NO DEPENDENCY"
    ) {
      setValue("dependencyTaskId", "");
    }
  }, [dependencyType, setValue]);

  useEffect(() => {
    // Ensure add drawer opens with clean dependency fields
    if (!IsEdit) {
      setValue("dependencyType", "");
      setValue("dependencyTaskId", "");
    }
  }, [IsEdit, setValue]);

  useEffect(() => {
    let isMounted = true;

    const fetchStageTasks = async () => {
      if (!Number.isFinite(runbookIdFromRoute)) return;
      if (!Number.isFinite(Number(stageId)) || Number(stageId) <= 0) return;
      try {
        const res = await getAllTaskInsideAStage(runbookIdFromRoute, stageId);

        const tasks = (res?.data ?? []) as Array<{
          taskId: number;
          taskName?: string;
          stageId?: number;
        }>;

        const currentTaskId = Number(TaskDetails?.taskId);
        const filtered = tasks.filter((t) => {
          const isSameStage = Number(t.stageId) === Number(stageId);
          const isCurrentTask =
            Number.isFinite(currentTaskId) &&
            Number(t.taskId) === currentTaskId;
          return isSameStage && !isCurrentTask;
        });
        if (isMounted) setDependencyTasks(filtered);
      } catch (error) {
        if (isMounted) setDependencyTasks([]);
        console.error(error);
      }
    };

    fetchStageTasks();

    return () => {
      isMounted = false;
    };
  }, [runbookIdFromRoute, stageId, TaskDetails?.taskId]);

  useEffect(() => {
    let isMounted = true;

    const fetchTaskDetails = async () => {
      if (!IsEdit || !TaskDetails?.taskId) return;
      try {
        const res = await getTaskDetailsById(TaskDetails.taskId);
        const task = res?.data as any;
        if (!isMounted || !task) return;
        const dependencyTypeFromDb = normalizeDependencyType(
          task.dependency?.dependencyName,
        );

        const matchedDependencyType =
          dependencyTypeOptions.find(
            (opt) => normalizeDependencyType(opt) === dependencyTypeFromDb,
          ) || "";
        reset({
          taskId: task.taskId ?? TaskDetails.taskId,
          Name: task.taskName ?? "",
          Description: task.description ?? "",
          Department: task.department ?? "",
          estimatedDuration: task.duration ?? 0,
          dependencyType: matchedDependencyType,
          assignedTo:
            task.assignedToId != null ? String(task.assignedToId) : "",
          dependencyTaskId:
            task.dependencyTaskId != null ? String(task.dependencyTaskId) : "",
        });
      } catch (error) {
        // If the GET by id endpoint is unavailable, we still fall back to TaskDetails values.
        console.error(error);
      }
    };

    fetchTaskDetails();

    return () => {
      isMounted = false;
    };
  }, [IsEdit, TaskDetails?.taskId, reset, dependencyTypeOptions]);

  return (
    <Box sx={{ p: 0 }}>
      <Box sx={{ p: 0 }}>
        <Typography
          sx={{
            fontWeight: "bold",
            p: 1,
            pl: 3,
            pt: 2,
          }}
        >
          Step Details
        </Typography>
        <Divider sx={{ my: 2 }} />
        <form
        //onSubmit={handleSubmit((data: any) => onSubmitHandler(data))}
        >
          <Box
            sx={{
              paddingLeft: 2,
              paddingRight: 2,
              maxHeight: "calc(100vh - 100px)",
              overflowY: "auto",
              "&::-webkit-scrollbar": { width: "6px" },
              "&::-webkit-scrollbar-thumb": {
                backgroundColor: "#e0e0e0",
                borderRadius: "10px",
              },
            }}
          >
            <FormInputTextV2
              control={control}
              disabled
              name="Name"
              type="text"
              label="Name"
              noColon
              placeholder="Enter step name"
              rules={{ required: "Please enter step name" }}
              required
            />

            <FormInputTextV2
              control={control}
              disabled
              name="Description"
              type="text"
              label="Description"
              noColon
              placeholder="Enter step Description"
              // rules={{ required: "Please enter step Description" }}
            />

            <FormInputTextV2
              control={control}
              disabled
              name="Department"
              type="text"
              label="Role"
              noColon
              placeholder="Role"
              // rules={{ required: "Please enter step Department" }}
            />

            <FormInputNumberV2
              control={control}
              disabled
              name="estimatedDuration"
              label="Estimated duration (min)"
              placeholder="0"
              // required
              // rules={{
              //   required: "Please enter duration",
              //   min: { value: 0, message: "Duration cannot be negative" },
              // }}
            />

            <FormInputSelectV2
              control={control}
              disabled={true}
              name="dependencyType"
              label="Dependency Type"
              menus={dependencyTypeOptions}
              noColon
            />

            {dependencyType &&
            normalizeDependencyType(dependencyType) !== "NO DEPENDENCY" ? (
              <Controller
                control={control}
                name="dependencyTaskId"
                rules={{
                  validate: (val: any) =>
                    dependencyType &&
                    normalizeDependencyType(dependencyType) !== "NO DEPENDENCY"
                      ? !!val || "Please select dependency task"
                      : true,
                }}
                render={({ field, fieldState }) => (
                  <Box sx={{ mb: 2 }}>
                    <FormControl
                      fullWidth
                      size="small"
                      error={!!fieldState.error}
                    >
                      <InputLabel id="dependency-task-select-label">
                        Dependent Task *
                      </InputLabel>
                      <Select
                        labelId="dependency-task-select-label"
                        disabled
                        label="Dependent Task *"
                        value={field.value || ""}
                        onChange={(e) => field.onChange(e.target.value)}
                      >
                        <MenuItem value="" disabled>
                          {dependencyTasks.length
                            ? "Select dependency task"
                            : "No tasks in this stage"}
                        </MenuItem>
                        {dependencyTasks.map((t) => (
                          <MenuItem key={t.taskId} value={String(t.taskId)}>
                            {t.taskName ? `${t.taskName}` : String(t.taskId)}
                          </MenuItem>
                        ))}
                      </Select>
                      {fieldState.error?.message ? (
                        <FormHelperText>
                          {fieldState.error.message}
                        </FormHelperText>
                      ) : null}
                    </FormControl>
                  </Box>
                )}
              />
            ) : null}
            {/* {isReady  && (
          <> */}
            <FormInputSelectV2
              control={control}
              disabled={true}
              name="assignedTo"
              label="Assigned To"
              noColon
              menus={assignedToMenu}
            />

            <Divider sx={{ pt: 2 }} />
            <Box sx={{ pt: 2, pb: 2 }}>
              <Typography sx={{ color: "black" }}>Required Output</Typography>
              <Typography sx={{ fontSize: 10, color: "grey" }}>
                Define what the Operator must fill in to complete this step.
              </Typography>
            </Box>
            <FormInputSelectV2
              control={control}
              name="type"
              label="Type"
              noColon
              menus={typeMenu}
            />
            <FormInputTextV2
              control={control}
              name="question"
              type="text"
              label="Label/Question"
              noColon
              placeholder="Enter question"
              // rules={{ required: "Please enter step Description" }}
            />
          </Box>
        </form>
      </Box>
    </Box>
  );
}
