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
  FormInputTextArea,
  FormInputFileV2,
} from "../../components/UI/InputFields";
import { Controller, useForm, useWatch } from "react-hook-form";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import CommonFormModal from "../../components/UI/CommonFormModal";
import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import {
  assignUser,
  getAllTasksInsideAStage,
  getDependencyOptions,
  getSameDepartment,
  getTaskDetailsById,
} from "../../services/task";
import { useRunbookStore } from "../../store/runbookStore";
import { useSimulationStore } from "../../store/simulateStore";
import DeleteIcon from "@mui/icons-material/Delete";

import {
  useCreateTask,
  useDeleteTask,
  useUpdateTask,
} from "../../hooks/tasks/useTaskMutation";
import { PdfViewerModal } from "../../components/UI/PdfViewerModal";
import { useAuthStore } from "../../store/AuthStore";
import { RUNBOOK_STATUS } from "../../constants/constants";
import { useTasks } from "../../hooks/tasks/useTasks";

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

export const DEPENDENCY_TYPES = {
  FINISH_TO_START: "FINISH TO START",
  START_TO_START: "START TO START",
  START_TO_FINISH: "START TO FINISH",
  FINISH_TO_FINISH: "FINISH TO FINISH",
} as const;
const dependencyTypeMap: Record<number, string> = {
  1: "FINISH TO START",
  2: "START TO START",
  3: "FINISH TO FINISH",
  4: "START TO FINISH",
};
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

// ✅ Utility to normalize dependency type

type RunbookAddTaskFormProp = {
  onClose: () => void;
  stageId: number;
  runbookStatus?: string;
  IsEdit: boolean;
  TaskDetails?: {
    taskId?: number;
    taskName?: string;
    department?: string;
    priority?: string;
    estimatedDuration?: number | string;
    description?: string;
    assignedToId?: number;
    attachments?: string;
    dependency?: string | null;
    dependencyTaskId?: number | null;
    desiredOutput?: string;
  };
};

export default function RunbookAddTaskForm({
  runbookStatus,
  onClose,
  stageId,
  IsEdit,
  TaskDetails,
}: RunbookAddTaskFormProp) {
  const {
    fetchRunbookDetails,
    users,
    multipleUserAssign,
    runbookId
  } = useRunbookStore();
  const {  refetch: onTaskAdded } = useTasks(Number(runbookId));
  const {id} = useParams<{ id: string }>();
  const runbookIdFromRoute=Number(id)
  // const params = useParams();
  // const runbookIdFromRoute = Number(
  //   (params as any)?.runbookId ?? (params as any)?.id,
  // );
  
 
  const { mutateAsync: createTask, isPending: isCreating } =
    useCreateTask(runbookIdFromRoute);
  const { mutateAsync: updateTask, isPending: isUpdating } =
    useUpdateTask(runbookIdFromRoute);
  const { mutateAsync: deleteTask } = useDeleteTask();
  
  const { isStartSimulate } = useSimulationStore();
  const { handleSubmit, control, setValue, getValues, reset } = useForm<any>({
    defaultValues: {
      taskId: TaskDetails?.taskId,
      Name: TaskDetails?.taskName || "",
      Description: TaskDetails?.description || "",
      Department: TaskDetails?.department || "",
      estimatedDuration: TaskDetails?.estimatedDuration || 0,
      assignedTo:
        TaskDetails?.assignedToId != null
          ? String(TaskDetails.assignedToId)
          : "",
      dependencyType: "",
      dependencyTaskId: "",
      desiredOutput: TaskDetails?.desiredOutput,
      attachments: [],
      attachmentsToRemove: [],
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

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const token = useAuthStore((state) => state.token);
  const [userAssignModalOpen, setUserAssignModalOpen] = useState(false);
  const [dependencyFeedback, setDependencyFeedback] = useState("");
  const [existingAttachments, setExistingAttachments] = useState<any[]>([]);
  const [attachmentFromTask, setAttachmentFromTask] = useState<any[]>([]);
  const [assignUserDetails, setAssignUserDetails] = useState({
    userName: "",
    count: 0,
    role: "",
  });
  const [pdfViewerModalOpen, setPdfViewerModalOpen] = useState(false);
  const [pdfFileLink, setPdfFileLink] = useState();
  type Task = {
    taskId: number;
    taskName?: string;
    stageId?: number;
  };

  const [dependencyTasks, setDependencyTasks] = useState<{
    acyclic: Task[];
    cyclic: Task[];
  }>({
    acyclic: [],
    cyclic: [],
  });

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

      try {
        let acyclic: Task[] = [];
        let cyclic: Task[] = [];

        if (IsEdit) {
          const res = await getDependencyOptions(TaskDetails?.taskId);
          ({ acyclic = [], cyclic = [] } = res?.data ?? {});
        } else {
          const res = await getAllTasksInsideAStage(
            runbookIdFromRoute,
            stageId,
          );
          const tasks = res?.data ?? [];

          // In create mode → all are selectable (no cycle concern)
          acyclic = tasks;
          cyclic = [];
        }

        if (!isMounted) return;
        setDependencyTasks({ acyclic, cyclic });
      } catch (err) {
        if (isMounted) setDependencyTasks({ acyclic: [], cyclic: [] });
        console.error(err);
      }
    };
    fetchStageTasks();

    return () => {
      isMounted = false;
    };
  }, [runbookIdFromRoute, stageId, TaskDetails?.taskId, IsEdit]);

  useEffect(() => {
    let isMounted = true;
    const fetchTaskDetails = async () => {
      if (!IsEdit || !TaskDetails?.taskId) return;

      try {
        const res = await getTaskDetailsById(TaskDetails.taskId);
        const task = res?.data;

        if (!isMounted || !task) return;

        setExistingAttachments(task.attachments || []);
        setAttachmentFromTask(task?.attachmentOutput || []);
        setDependencyFeedback(task?.feedbackOutput || "");
        reset({
          taskId: task.taskId ?? "",
          Name: task.taskName ?? "",
          Description: task.description ?? "",
          Department: task.department ?? "",
          estimatedDuration: task.estimatedDuration ?? 0,

          // ✅ FIXED: USE dependencyId (NOT dependency object)
          dependencyType: task.dependencyId
            ? dependencyTypeMap[task.dependencyId]
            : "No dependency",

          dependencyTaskId: task.dependencyTaskId
            ? String(task.dependencyTaskId)
            : "",

          assignedTo:
            task.assignedToId != null ? String(task.assignedToId) : "",

          desiredOutput: task.desiredOutput ?? "",
          attachments: [],
          attachmentsToRemove: [],
        });
      } catch (error) {
        console.error(error);
      }
    };
    fetchTaskDetails();

    return () => {
      isMounted = false;
    };
  }, [IsEdit, TaskDetails?.taskId, reset, dependencyTypeOptions]);
  const disabledStatus = ["READY", "UPCOMING", "ACTIVE", "COMPLETED"];
  const isDisabled = runbookStatus
    ? disabledStatus.includes(runbookStatus)
    : false;

  const handleDeleteAttachment = (attachmentId: number) => {
    const current = getValues("attachmentsToRemove") || [];

    if (!current.includes(attachmentId)) {
      setValue("attachmentsToRemove", [...current, attachmentId], {
        shouldDirty: true,
        shouldValidate: true,
      });
    }
    setExistingAttachments((prev) =>
      prev.filter((file) => file.fileId !== attachmentId),
    );
  };

  const handlePdfViewerModalOpen = (file: any) => {
    if (!file?.previewUrl) return;
    setPdfViewerModalOpen(true);
    setPdfFileLink(file?.previewUrl);
  };
  // const onSubmitHandler = async (data: any) => {
  //   try {
  //     const dependencyTypeNormalized = normalizeDependencyType(
  //       data.dependencyType,
  //     );

  //     const payload: any = {
  //       taskName: data.Name,
  //       description: data.Description || "",
  //       stageId: Number(stageId),
  //       //priority: data.Priority,
  //       duration: Number(data.estimatedDuration),
  //       department: data.Department || "",
  //       assignedToId: data.assignedTo ? Number(data.assignedTo) : null,
  //       desiredOutput: data.desiredOutput || "",
  //       files:data.attachments,
  //     };

  //     if (
  //       !dependencyTypeNormalized ||
  //       dependencyTypeNormalized === "NO DEPENDENCY"
  //     ) {
  //       payload.dependency = null;
  //       payload.dependencyTaskId = null;
  //     } else {
  //       payload.dependency = dependencyTypeNormalized;
  //       payload.dependencyTaskId = Number(data.dependencyTaskId);
  //     }

  //     if (IsEdit && TaskDetails?.taskId) {
  //       const editPayload: any = {
  //         taskName: data.Name,
  //         assignedToId: data.assignedTo ? Number(data.assignedTo) : null,
  //         description: data.Description || "",
  //         stageId: Number(stageId),
  //         // priority: data.Priority || null,
  //         duration: Number(data.estimatedDuration) || null,
  //         department: data.Department,
  //         desiredOutput: data.desiredOutput || "",
  //       };

  //       if (
  //         !dependencyTypeNormalized ||
  //         dependencyTypeNormalized === "NO DEPENDENCY"
  //       ) {
  //         editPayload.dependency = null;
  //         editPayload.dependencyTaskId = null;
  //       } else {
  //         editPayload.dependency = dependencyTypeNormalized;
  //         editPayload.dependencyTaskId = Number(data.dependencyTaskId);
  //       }

  //       const success = await onPutTasks?.(TaskDetails.taskId, editPayload);
  //       const res = await getSameDepartment(TaskDetails.taskId);

  //       const assignedUser = users.find(
  //         (u) =>
  //           u.userId === Number(data.assignedTo || TaskDetails?.assignedToId),
  //       );

  //       setAssignUserDetails({
  //         userName: assignedUser?.username || "Unknown",
  //         count: res.data,
  //         role: TaskDetails?.department || "other",
  //       });
  //       if (res.data === 0) {
  //         setUserAssignModalOpen(false);
  //         onClose();
  //       } else {
  //         setUserAssignModalOpen(true);
  //       }

  //       //if(success){onClose();}
  //     } else {
  //       const success = await onPostTasks?.(payload);
  //       if (success) {
  //         onClose();
  //       }
  //     }
  //     onTaskAdded();
  //   } catch (error) {
  //     console.error(error);
  //   }
  // };
  // Path to your axiosClient file
  const onSubmitHandler = async (data: any): Promise<boolean> => {
    try {
      const formData = new FormData();

      // 🔹 Common fields
      formData.append("taskName", data.Name || "");
      formData.append("description", data.Description || "");
      formData.append("stageId", String(stageId));
      formData.append("duration", String(data.estimatedDuration || 0));
      formData.append("department", data.Department || "");
      formData.append("desiredOutput", data.desiredOutput || "");

      if (data.assignedTo) {
        formData.append("assignedToId", String(data.assignedTo));
      }

      // 🔹 Dependency
      const dependencyTypeNormalized = normalizeDependencyType(
        data.dependencyType,
      );

      if (
        dependencyTypeNormalized &&
        dependencyTypeNormalized !== "NO DEPENDENCY"
      ) {
        formData.append("dependency", dependencyTypeNormalized);

        if (data.dependencyTaskId) {
          formData.append("dependencyTaskId", String(data.dependencyTaskId));
        }
      }

      // 🔹 Files
      if (data.attachments?.length) {
        Array.from(data.attachments).forEach((file: any) => {
          formData.append("files", file);
        });
      }

      if (!IsEdit) {
        await createTask(formData);
         onClose();
        onTaskAdded();
        return true;
      }
      const taskId = TaskDetails?.taskId;

      if (!taskId) {
        throw new Error("Task ID missing for update");
      }

      if (data.attachmentsToRemove?.length) {
        data.attachmentsToRemove.forEach((id: number) => {
          formData.append("attachmentsToRemove", String(id));
        });
      }

      if (runbookStatus === RUNBOOK_STATUS.DRAFT) {
        await updateTask({ taskId, formData });
       
        onClose();
      }

      if (runbookStatus === RUNBOOK_STATUS.READY) {
        await assignUser({
          taskId,
          assigneeId: Number(data.assignedTo),
        });
        const res = await getSameDepartment(taskId);
        const assignedUser = users.find(
          (u:any) =>
            u.userId === Number(data.assignedTo || TaskDetails?.assignedToId),
        );

        setAssignUserDetails({
          userName: assignedUser?.username || "Unknown",
          count: res.data,
          role: TaskDetails?.department || "other",
        });

        if (res.data === 0) {
          setUserAssignModalOpen(false);
          onClose();
        } else {
          setUserAssignModalOpen(true);
        }
      }

      onTaskAdded();

      return true;
    } catch (error: any) {
      console.error("Request failed:", error?.response?.data || error.message);
      return false;
    }
  };

  const handleAssignMultipleUser = async () => {
    try {
      if (TaskDetails?.taskId && runbookStatus === RUNBOOK_STATUS.READY) {
        const res = await multipleUserAssign(Number(TaskDetails?.taskId));
        await fetchRunbookDetails(runbookIdFromRoute);
        await onTaskAdded();
        setUserAssignModalOpen(false);
        onClose();
        // if (res) {
        //   onClose();
        // }
      }
    } catch (error) {
      console.error(error);
    }
  };

  const handleDeleteConfirm = async () => {
    try {
      if (TaskDetails?.taskId) {
        const success = await deleteTask(Number(TaskDetails.taskId));
        await onTaskAdded();
        setIsDeleteModalOpen(false);
        if (success) {
          onClose();
        }
      }
    } catch (error) {
      console.error("Failed to delete stage:", error);
    }
  };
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
          {IsEdit ? "Edit Step" : "Add Step"}
        </Typography>
        <Divider sx={{ my: 2 }} />
        <form onSubmit={handleSubmit((data: any) => onSubmitHandler(data))}>
          <Box
            sx={{
              paddingLeft: 2,
              paddingRight: 2,
              maxHeight:
                runbookStatus === RUNBOOK_STATUS.DRAFT || runbookStatus === RUNBOOK_STATUS.READY
                  ? "calc(100vh - 200px)"
                  : "",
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
              name="Name"
              type="text"
              label="Name"
              noColon
              placeholder="Enter step name"
              rules={{ required: "Please enter step name" }}
              required
              disabled={isDisabled}
            />
            <FormInputTextArea
              control={control}
              name="Description"
              label="Description"
              placeholder="Enter step Description"
              rows={3}
              noColon
              disabled={isDisabled}
            />
           

            <FormInputTextV2
              control={control}
              name="Department"
              type="text"
              label="Role"
              noColon
              placeholder="Role"
              disabled={isDisabled}
            />

            <FormInputNumberV2
              control={control}
              name="estimatedDuration"
              label="Estimated duration (min)"
              placeholder="0"
              disabled={isDisabled}
            />

            <FormInputSelectV2
              control={control}
              name="dependencyType"
              label="Dependency Type"
              menus={dependencyTypeOptions}
              noColon
              disabled={isDisabled}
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
                disabled={isStartSimulate}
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
                        label="Dependent Task *"
                        value={field.value || ""}
                        onChange={(e) => field.onChange(e.target.value)}
                        disabled={isDisabled}
                      >
                        <MenuItem value="" disabled>
                          {dependencyTasks.acyclic.length ||
                          dependencyTasks.cyclic.length
                            ? "Select dependency task"
                            : "No tasks available"}
                        </MenuItem>

                        {/* Acyclic → selectable */}
                        {dependencyTasks.acyclic.map((t) => (
                          <MenuItem key={t.taskId} value={String(t.taskId)}>
                            {t.taskName ?? String(t.taskId)}
                          </MenuItem>
                        ))}

                        {/* Cyclic → visible but disabled */}
                        {dependencyTasks.cyclic.map((t) => (
                          <MenuItem
                            key={t.taskId}
                            value={String(t.taskId)}
                            disabled
                            sx={{ opacity: 0.5 }}
                          >
                            {t.taskName ?? String(t.taskId)}
                          </MenuItem>
                        ))}
                      </Select>
                      {fieldState.error?.message && (
                        <FormHelperText>
                          {fieldState.error.message}
                        </FormHelperText>
                      )}
                    </FormControl>
                  </Box>
                )}
              />
            ) : null}
            {isDisabled ? (
              <FormInputSelectV2
                control={control}
                name="assignedTo"
                label="Assigned To"
                noColon
                menus={assignedToMenu}
                disabled={isStartSimulate || runbookStatus !== RUNBOOK_STATUS.READY}
              />
            ) : null}

            {/* --------------Attachment part---------------- */}
            {runbookStatus === RUNBOOK_STATUS.DRAFT ? (
              <FormInputFileV2
                control={control}
                name="attachments"
                label="Attachments"
                existingAttachmentLen={existingAttachments.length}
                multiple
                runbookStatus={runbookStatus}
              />
            ) : null}

            {existingAttachments.length > 0 && (
              <Box sx={{}}>
                <Typography variant="subtitle2">
                  Existing Attachments
                </Typography>

                {existingAttachments.map((file) => (
                  <Box
                    sx={{
                      display: "flex",
                      border: "1px solid #eee",

                      justifyContent: "space-between",
                      alignItems: "center",

                      p: 1,
                      borderRadius: 1,
                      mt: 1,
                    }}
                  >
                    <Button
                      key={file.fileId}
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        textAlign: "left",
                        borderRadius: 1,
                        mt: 0,
                        width: "100%",
                      }}
                      onClick={() => handlePdfViewerModalOpen(file)}
                    >
                      {/* <a href={file.fileUrl} target="_blank" rel="noreferrer"> */}
                      {file.fileName}
                      {/* </a> */}
                    </Button>
                    {runbookStatus === RUNBOOK_STATUS.DRAFT ? (
                      <Button
                        color="error"
                        size="small"
                        sx={{ borderRadius: 20, width: 5 }}
                        onClick={() => {
                          handleDeleteAttachment(file.fileId);
                        }}
                      >
                        <DeleteIcon sx={{ color: "#e76d40", fontSize: 20 }} />
                      </Button>
                    ) : null}
                  </Box>
                ))}
              </Box>
            )}

            {/* --------------Attachment part---------------- */}
            {/* {isReady  && (
          <> */}

            <Divider sx={{ pt: 2 }} />
            <Box sx={{ pt: 2, pb: 2 }}>
              <Typography sx={{ color: "black" }}>Required Output</Typography>
              <Typography sx={{ fontSize: 10, color: "grey" }}>
                Define what the Operator must fill in to complete this step.
              </Typography>
            </Box>
            <FormInputTextArea
              control={control}
              name="desiredOutput"
              label=""
              placeholder="Enter required output"
              rows={3}
              noColon
              disabled={isDisabled}
            />

            {(dependencyFeedback || attachmentFromTask?.length > 0) &&
              (runbookStatus === RUNBOOK_STATUS.ACTIVE || runbookStatus === RUNBOOK_STATUS.COMPLETED) && (
                <Box>
                  <Divider sx={{ pt: 2 }} />
                  <Typography mt={1} mb={1}>
                    <b>Output from assigned user</b>
                  </Typography>
                </Box>
              )}
            {/* {dependencyFeedback &&( runbookStatus === "ACTIVE"||runbookStatus === "COMPLETED") && ( */}
            {dependencyFeedback &&
              (runbookStatus === RUNBOOK_STATUS.ACTIVE || runbookStatus === RUNBOOK_STATUS.COMPLETED) && (
                <Box>
                  <Box>
                    <b>Output: </b>&nbsp;{dependencyFeedback}
                  </Box>
                </Box>
              )}

            {attachmentFromTask?.length > 0 &&
              (runbookStatus === RUNBOOK_STATUS.ACTIVE || runbookStatus === RUNBOOK_STATUS.COMPLETED) && (
                <Box sx={{ mt: 2 }}>
                  <Typography variant="subtitle2">
                    <b>Attachments from assigned user :</b>
                  </Typography>

                  {attachmentFromTask.map((file: any) => (
                    <Button
                      key={file.fileId}
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        border: "1px solid #eee",
                        p: 1,
                        borderRadius: 1,
                        mt: 1,
                        width: "100%",
                      }}
                      onClick={() => handlePdfViewerModalOpen(file)}
                    >
                      {file.fileName}
                    </Button>
                  ))}
                </Box>
              )}
          </Box>

          {runbookStatus === RUNBOOK_STATUS.DRAFT || runbookStatus === RUNBOOK_STATUS.READY ? (
            <Box>
              <Box
                sx={{
                  position: "fixed",
                  bottom: 0,
                  borderTop: 0,
                  boxShadow: "inset 0px 10px 15px -10px rgba(0,0,0,0.1)",
                  height: "10%",
                  width: {
                    xs: "100vw",
                    sm: 400,
                  },
                  visibility:
                    isDisabled && isStartSimulate === true
                      ? "hidden"
                      : "visible",
                  p: 2,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  bgcolor: "white",
                }}
              >
                {IsEdit ? (
                  <Button
                    variant="outlined"
                    color="error"
                    startIcon={<DeleteOutlineIcon />}
                    onClick={() => setIsDeleteModalOpen(true)}
                    sx={{
                      textTransform: "none",
                      borderColor: "#ffcccb",
                      color: "#d32f2f",
                      p: 0.5,
                    }}
                  >
                    Delete
                  </Button>
                ) : (
                  <Button disabled></Button>
                )}

                <Box sx={{ display: "flex", gap: 1 }}>
                  <Button
                    onClick={(e) => {
                      (e.currentTarget as HTMLButtonElement).blur();
                      onClose();
                    }}
                    sx={{ textTransform: "none", color: "black", p: 0.5 }}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    variant="contained"
                    sx={{ textTransform: "none", borderRadius: 2, p: 0.5 }}
                  >
                    {isCreating || isUpdating ? "Saving..." : "Save"}
                  </Button>
                </Box>
              </Box>
            </Box>
          ) : null}
        </form>

        <CommonFormModal
          open={isDeleteModalOpen}
          title="Delete Task"
          onClose={() => setIsDeleteModalOpen(false)}
          onSubmit={() => handleDeleteConfirm()}
          width={450}
          okText="Delete"

          // Optional: you can add a red color style to the button in the CommonFormModal logic
        >
          <Typography>
            Are you sure you want to delete the step{" "}
            <strong>"{TaskDetails?.taskName}"</strong>?
          </Typography>
        </CommonFormModal>
        {/* ----Same user assign----------- */}
        <CommonFormModal
          open={userAssignModalOpen}
          title="User Details"
          onClose={() => setUserAssignModalOpen(false)}
          onSubmit={() => handleAssignMultipleUser()}
          width={450}
          okText="Yes, apply to all"
        >
          <Typography>
            Apply <b>{assignUserDetails.userName}</b> to all{" "}
            <b>{assignUserDetails.role}</b> role? ({assignUserDetails.count}{" "}
            unassigned)
          </Typography>
        </CommonFormModal>
        <PdfViewerModal
          open={pdfViewerModalOpen}
          onClose={() => setPdfViewerModalOpen(false)}
          fileUrl={pdfFileLink}
          token={token ?? undefined}
        />
      </Box>
      {/* <NotificationAppSnackbar
        openSnackbar={snack.open}
        onClose={closeSnack}
        messageSnackBar={snack.message}
        backgroundcolor={snack.isSuccess ? "#2e7d32" : "#d32f2f"}
        icon={snack.isSuccess ? CheckCircleOutlineIcon : CancelIcon}
      /> */}
    </Box>
  );
}
