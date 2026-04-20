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
  InputTextArea,
} from "../../components/UI/InputFields";
import { Controller, useForm, useWatch } from "react-hook-form";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import CommonFormModal from "../../components/UI/CommonFormModal";
import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { getAllTaskInsideAStage, getTaskDetailsById } from "../../services/task";
import {useRunbookStore } from '../../store/runbookStore';
import { useSimulationStore } from "../../store/simulateStore";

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
  runbookStatus?:string;
  // onTaskAdded: () => void;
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
  
};

export default function RunbookAddTaskForm({
  runbookStatus,
  onClose,
  stageId,
  IsEdit,

  TaskDetails,
}: RunbookAddTaskFormProp) {
  const {fetchTasks:onTaskAdded,users,deleteTask:onDeleteTask,createTask:onPostTasks,updateTask:onPutTasks,snack,closeSnack} = useRunbookStore()
  const params = useParams();
  const runbookIdFromRoute = Number((params as any)?.runbookId ?? (params as any)?.id);
  const { isStartSimulate } = useSimulationStore();
  console.log(isStartSimulate);
  const { handleSubmit, control, setValue, reset } = useForm<any>({
    defaultValues: {
      taskId: TaskDetails?.taskId,
      Name: TaskDetails?.taskName || "",
      Description: TaskDetails?.description || "",
      Department: TaskDetails?.department || "",
      estimatedDuration: TaskDetails?.duration || 0,
      assignedTo:
        TaskDetails?.assignedToId != null ? String(TaskDetails.assignedToId) : "",
      dependencyType: "",
      dependencyTaskId: "",
    },
  })
 
  const assignedToMenu = useMemo(() => 
    users?.map((user: any) => ({
      label: user.username, 
      value: String(user.userId),   
    })) || [],
    [users]
  );

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [dependencyTasks, setDependencyTasks] = useState<
    Array<{ taskId: number; taskName?: string; stageId?: number }>
  >([]);

  const dependencyType = useWatch({ control, name: "dependencyType" });

  const dependencyTypeOptions = useMemo(() => {
    return ["No dependency", ...Object.values(DEPENDENCY_TYPES)];
  }, []);

  useEffect(() => {
    if (!dependencyType || normalizeDependencyType(dependencyType) === "NO DEPENDENCY") {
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
            Number.isFinite(currentTaskId) && Number(t.taskId) === currentTaskId;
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
          task.dependency?.dependencyName
        );

        const matchedDependencyType =
          dependencyTypeOptions.find(
            (opt) =>
              normalizeDependencyType(opt) === dependencyTypeFromDb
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

  const onSubmitHandler = async (data: any) => {

    try {
      const dependencyTypeNormalized = normalizeDependencyType(data.dependencyType);
      const payload: any = {
        taskName: data.Name,
        description: data.Description || "",
        stageId: Number(stageId),
        //priority: data.Priority,
        duration: Number(data.estimatedDuration),
        department: data.Department || "",
        assignedToId: data.assignedTo ? Number(data.assignedTo) : null,
      };

      if (!dependencyTypeNormalized || dependencyTypeNormalized === "NO DEPENDENCY") {
        payload.dependency = null;
        payload.dependencyTaskId = null;
      } else {
        payload.dependency = dependencyTypeNormalized;
        payload.dependencyTaskId = Number(data.dependencyTaskId);
      }

      if (IsEdit && TaskDetails?.taskId) {
        
        const editPayload: any = {
          taskName: data.Name,
          assignedToId: data.assignedTo ? Number(data.assignedTo) : null,
          description: data.Description || "",
          stageId: Number(stageId),
          // priority: data.Priority || null,
          duration: Number(data.estimatedDuration) || null,
          department: data.Department,

        };

        if (!dependencyTypeNormalized || dependencyTypeNormalized === "NO DEPENDENCY") {
          editPayload.dependency = null;
          editPayload.dependencyTaskId = null;
        } else {
          editPayload.dependency = dependencyTypeNormalized;
          editPayload.dependencyTaskId = Number(data.dependencyTaskId);
        }
        //console.log(editPayload);

        const success=await onPutTasks?.(TaskDetails.taskId, editPayload);
        if(success){onClose();}
        const success=await onPutTasks?.(TaskDetails.taskId, editPayload);
        if(success){onClose();}
      } else {
        const success=await onPostTasks?.(payload);
        if(success){onClose();}
        const success=await onPostTasks?.(payload);
        if(success){onClose();}
      }
      
      
      onTaskAdded();
      
      
    } catch (error) {
      console.error(error);
    }
  };

  const handleDeleteConfirm = async () => {
    try {
      if (TaskDetails?.taskId) {
        const success=await onDeleteTask?.(Number(TaskDetails.taskId));
        const success=await onDeleteTask?.(Number(TaskDetails.taskId));
        setIsDeleteModalOpen(false);
        if(success){onClose();}
        if(success){onClose();}
      }
    } catch (error) {
      console.error("Failed to delete stage:", error);
    }
  };



  return (
    <Box sx={{ p: 0 }}>

      <Box sx={{ p: 0 }}>
        <Typography sx={{
          fontWeight: "bold",
          p: 1, pl: 3, pt: 2
        }}>
          {IsEdit ? "Edit Step" : "Add Step"}
        </Typography>
        <Divider sx={{ my: 2 }} />
        <form onSubmit={handleSubmit((data: any) => onSubmitHandler(data))}>
          <Box sx={{
            paddingLeft: 2, paddingRight: 2,
            /* 1. Set a maximum height (example: 400px or 70vh) */
          maxHeight: "calc(100vh - 200px)", 
          /* 2. Enable vertical scrolling */
          overflowY: "auto", 
          /* 3. Optional: Smooth scrollbar for cleaner look */
          '&::-webkit-scrollbar': { width: '6px' },
          '&::-webkit-scrollbar-thumb': { backgroundColor: '#e0e0e0', borderRadius: '10px' }
          
          }}>
            <FormInputTextV2
              control={control}
              name="Name"
              type="text"
              label="Name"
              noColon
              placeholder="Enter step name"
              rules={{ required: "Please enter step name" }}
              required
              disabled={runbookStatus === "READY" }
            />
            <InputTextArea
              control={control}
              name="Description"
              label="Description"
              placeholder="Enter step Description"
              rows={3}
              disabled={runbookStatus === "READY"}
            />
            {/* <FormInputTextV2
              control={control}
              name="Description"
              type="text"
              label="Description"
              noColon
              placeholder="Enter step Description"
              disabled={runbookStatus === "READY"}
            // rules={{ required: "Please enter step Description" }}

            /> */}

            <FormInputTextV2
              control={control}
              name="Department"
              type="text"
              label="Role"
              noColon
              placeholder="Role"
              disabled={runbookStatus === "READY"}
            // rules={{ required: "Please enter step Department" }}

            />

            {/* <FormInputSelectV2
            control={control}
            name="Priority"
            label="Priority"
            noColon
            menus={priorityOptions}
            // rules={{ required: "Please select a role" }}
            // required
          /> */}

            <FormInputNumberV2
              control={control}
              name="estimatedDuration"
              label="Estimated duration (min)"
              placeholder="0"
              disabled={runbookStatus === "READY"}
            // required
            // rules={{
            //   required: "Please enter duration",
            //   min: { value: 0, message: "Duration cannot be negative" },
            // }}
            />
            {runbookStatus === "READY"  ? (
              <>
                <FormInputSelectV2
                  control={control}
                  name="dependencyType"
                  label="Dependency Type"
                  menus={dependencyTypeOptions}
                  noColon
                  disabled={isStartSimulate}
                />

                {dependencyType && normalizeDependencyType(dependencyType) !== "NO DEPENDENCY" ? (
                  <Controller
                    control={control}
                    name="dependencyTaskId"
                    rules={{
                      validate: (val: any) =>
                        dependencyType && normalizeDependencyType(dependencyType) !== "NO DEPENDENCY"
                          ? !!val || "Please select dependency task"
                          : true,
                    }}
                    disabled={isStartSimulate}
                    render={({ field, fieldState }) => (
                      <Box sx={{ mb: 2 }}>
                        <FormControl fullWidth size="small" error={!!fieldState.error}>
                          <InputLabel id="dependency-task-select-label">
                            Dependent Task *
                          </InputLabel>
                          <Select
                            labelId="dependency-task-select-label"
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
                          {fieldState.error?.message && (
                            <FormHelperText>{fieldState.error.message}</FormHelperText>
                          )}
                        </FormControl>
                      </Box>
                    )}
                  />
                ) : null}
                 <FormInputSelectV2
                    control={control}
                    name="assignedTo"
                    label="Assigned To"
                    noColon
                    menus={assignedToMenu}
                    disabled={isStartSimulate}
                  />
              </>
            ) : null}


           
               {/* {isReady  && (
          <> */}
           
             
            <Divider sx={{pt:2}}/>
            <Box sx={{pt:2,pb:2}}>
            <Typography sx={{ color:'black'}}>Required Output</Typography>
            <Typography sx={{fontSize:10, color:"grey"}}>Define what the Operator must fill in to complete this step.</Typography>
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
            {/* </>
        )} */}

          </Box>

          <Box>
            <Box
              sx={{
                position: "fixed",
                bottom: 0,
                borderTop: 0,
                boxShadow: "inset 0px 10px 15px -10px rgba(0,0,0,0.1)",
                height: "10%", // Changed to auto for better responsiveness
              width: { 
                xs: '100vw', 
                sm: 400 
              },

                p: 2,
                //  p: IsEdit?2:3,
                //  pl:IsEdit?8:0,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                bgcolor: "white", // Ensures content doesn't show behind it
              }}
            >
              {IsEdit ?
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
                </Button> :
                <Button disabled></Button>
              }

              <Box sx={{ display: "flex", gap: 1 }}>
                <Button
                  onClick={(e) => {
                    //to prevent the console warning(focus warning)
                    (e.currentTarget as HTMLButtonElement).blur();
                    onClose();
                  }}
                  sx={{ textTransform: "none", color: "black", p: 0.5, }}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="contained"
                  sx={{ textTransform: "none", borderRadius: 2, p: 0.5, }}
                >
                  Save
                </Button>
              </Box>
            </Box>
          </Box>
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
