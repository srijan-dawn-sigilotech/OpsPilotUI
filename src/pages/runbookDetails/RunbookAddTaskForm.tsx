import { Box, Button, Divider, Typography } from "@mui/material";
import {
  FormInputNumberV2,
  FormInputTextV2,
} from "../../components/UI/InputFields";
import { useForm } from "react-hook-form";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import CommonFormModal from "../../components/UI/CommonFormModal";
import { useState } from "react";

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

type RunbookAddTaskFormProp = {
  onClose: () => void;
  stageId: number;
  onTaskAdded: () => void;
  IsEdit: boolean;
  TaskDetails?: {
    taskId?: number;
    taskName?: string;
    department?: string;
    priority?: string;
    duration?: number | string;
    description?: string;
  };
  onDeleteTask?: (id: number) => Promise<void>;
  onPostTasks?: (payload: any) => Promise<void>;
  onPutTasks?: (id: number, payload: any) => Promise<void>;
};

export default function RunbookAddTaskForm({
  onClose,
  stageId,
  IsEdit,
  onDeleteTask,
  TaskDetails,
  onTaskAdded,
  onPostTasks,
  onPutTasks,
}: RunbookAddTaskFormProp) {
  const { handleSubmit, control } = useForm({
    // 'values' replaces 'defaultValues' for reactive updates
    values: {
      taskId: TaskDetails?.taskId,
      Name: TaskDetails?.taskName || "",
      Description: TaskDetails?.description || "",
      Department: TaskDetails?.department || "",
      estimatedDuration: TaskDetails?.duration || 0,
    },
  });
 
  const priorityOptions = Object.values(PRIORITY);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const onSubmitHandler = async (data: any) => {
    
    try {
      const payload : any = {
        taskName: data.Name,
        description: data.Description || "", 
        stageId: Number(stageId),
        //priority: data.Priority,
        duration: Number(data.estimatedDuration),
        assignedToId: 1, 
        department: data.Department || "", 
        dependency: "FINISH TO START", 
        attachments: "" 
      };

      if (IsEdit && TaskDetails?.taskId) {
        
         const editPayload : any = {
            taskName: data.Name,
            description: data.Description || "", 
            stageId: Number(stageId),
           // priority: data.Priority || null,
            duration: Number(data.estimatedDuration) || null,
            assignedToId: 1, 
            department: data.Department , 
            
      };
      console.log(editPayload);
      
        await onPutTasks?.(TaskDetails.taskId, editPayload);
      } else {
        
        await onPostTasks?.(payload);
      }
      onTaskAdded();
      onClose();
    } catch (error) {
      console.error(error);
    }
  };

  const handleDeleteConfirm = async () => {
    try {
      if (TaskDetails?.taskId) {
        await onDeleteTask?.(Number(TaskDetails.taskId));
        setIsDeleteModalOpen(false);
        onClose();
      }
    } catch (error) {
      console.error("Failed to delete stage:", error);
    }
  };

  

  return (
    <Box sx={{ p: 0 }}>

    <Box sx={{p:0}}>
      <Typography sx={{ fontWeight: "bold", 
         p: 1,pl:3, pt:2 
        }}> 
        {IsEdit?"Edit Step" : "Add Step" } 
        </Typography>
      <Divider sx={{ my: 2 }} />
      <form onSubmit={handleSubmit((data: any) => onSubmitHandler(data))}>
        <Box sx={{ 
          paddingLeft: 2, paddingRight: 2 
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
          />

          <FormInputTextV2
            control={control}
            name="Description"
            type="text"
            label="Description"
            noColon
            placeholder="Enter step Description"
            // rules={{ required: "Please enter step Description" }}
            
          />

          <FormInputTextV2
            control={control}
            name="Department"
            type="text"
            label="Role"
            noColon
            placeholder="Role"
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
            // required
            // rules={{
            //   required: "Please enter duration",
            //   min: { value: 0, message: "Duration cannot be negative" },
            // }}
          />
           <FormInputTextV2
            control={control}
            name="Dependency (optional)"
            type="text"
            label="Dependency (optional)"
            noColon
            placeholder="Dependency (optional)"
            // rules={{ required: "Please enter step Department" }}
            
          />
        </Box>
        
        <Box>
          <Box
            sx={{
              position: "fixed",
              bottom: 0,
              borderTop: 0,
              boxShadow: "inset 0px 10px 15px -10px rgba(0,0,0,0.1)",
              height: "10%",
              width: 'auto',
              minWidth:300, maxWidth:'90vw',
              p:2,
              //  p: IsEdit?2:3,
              //  pl:IsEdit?8:0,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              bgcolor: "white", // Ensures content doesn't show behind it
            }}
          >
            {IsEdit?
            <Button
              variant="outlined"
              color="error"
              startIcon={<DeleteOutlineIcon />}
              onClick={()=>setIsDeleteModalOpen(true)}
              sx={{
                textTransform: "none",
                borderColor: "#ffcccb",
                color: "#d32f2f",
                p:0.5,
              }}
            >
             Delete
            </Button>:
            <Button disabled></Button>
            }

            <Box sx={{ display: "flex", gap: 1 }}>
              <Button
                onClick={(e) => {
                  //to prevent the console warning(focus warning)
                  (e.currentTarget as HTMLButtonElement).blur();
                  onClose();
                }}
                sx={{ textTransform: "none", color: "black",p:0.5, }}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="contained"
                sx={{ textTransform: "none", borderRadius: 2,p:0.5, }}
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
        onSubmit={()=>handleDeleteConfirm()}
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
    </Box>
  );
}
