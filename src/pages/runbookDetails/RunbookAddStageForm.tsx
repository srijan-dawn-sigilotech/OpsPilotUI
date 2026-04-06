import { useEffect, useState } from "react";
import { Box, Paper, Typography, Stack, Button } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import { FormButtonV2, FormInputTextV2 } from "../../components/UI/InputFields";
import { useForm } from "react-hook-form";

type RunbookAddStageProp = {
  runbookid: number;
  onStageAdded?: () => void;
  IsEdit?: boolean;
  stageId?: number;
  IsmodelOpen?: boolean;
  initialData?: {
    title: string;
    description: string;
  };
  onClose?: () => void;
  onPostStage?: (payload: any) => Promise<void>;
  onPutStage?: (id: number, payload: any) => Promise<void>;
};

const RunbookAddStage = ({
  onStageAdded,
  onPostStage,
  onPutStage,
  runbookid,
  IsEdit,
  onClose,
  stageId,
  IsmodelOpen,
  initialData,
}: RunbookAddStageProp) => {
  const [open, setOpen] = useState(IsmodelOpen);
  const [loading, setLoading] = useState(Boolean);
  
  const { handleSubmit, control, reset } = useForm({
    defaultValues: {
      stageName: "",
      description: "",
      runbookId: runbookid,
    },
  });

  useEffect(() => {
    if (IsEdit && initialData) {
      reset({
        stageName: initialData.title,
        description: initialData.description,
        runbookId: runbookid,
      });
    }
  }, [initialData, IsEdit, reset, runbookid]);

  // 1. Added 'async' here
  const onSubmitHandler = async (data: any) => {
    setLoading(true);
    const payload = {
      stageName: data.stageName,
      description: data.description || "",
      runbookId: Number(runbookid),
    };
    try {
      if (IsEdit && stageId) {
        //Edit Stage
        await onPutStage?.(stageId, payload);
        
        onClose?.();
        setLoading(false);
      } else {
        //Add Stage
         await onPostStage?.(payload);
        //console.log("Success:", res);
        setOpen(false);
        reset();
        setLoading(false);
      }
      onStageAdded?.();
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ p: 2 }}>
      {!open ? (
        <Box sx={{ p: 0 }}>
          <Button
            fullWidth
            variant="text"
            startIcon={<AddIcon sx={{ fontSize: 18 }} />}
            onClick={() => setOpen(true)}
            sx={{
              py: 1.5,
              textTransform: "none",
              backgroundColor: "#f9fafb",
              border: "1px dashed #d1d5db",
              borderRadius: "8px",
              color: "#4b5563",
              fontSize: "0.875rem",
              fontWeight: 500,
              "&:hover": {
                backgroundColor: "#f3f4f6",
                borderColor: "#9ca3af",
              },
            }}
          >
            Add Stage
          </Button>
        </Box>
      ) : (
        <Paper
          variant="outlined"
          sx={{
            p: 3,
            maxWidth: "auto",
            borderRadius: 2,
            border: "2px dashed #0a7aff",
          }}
        >
          <form onSubmit={handleSubmit(onSubmitHandler)}>
            <Typography variant="h6" fontWeight="bold" fontSize={16}>
              {IsEdit ? "Edit stage" : " New stage"}
            </Typography>

            <Stack spacing={2.5} sx={{ mt: 2 }}>
              <FormInputTextV2
                control={control}
                value={initialData}
                name="stageName"
                label="Stage name"
                noColon
                rules={{ required: "Stage name is required" }}
                required
              />

              <FormInputTextV2
                control={control}
                name="description"
                label="Description (Optional)"
                noColon
              />

              <Stack direction="row" spacing={2}>
                <Box flex={1}>
                  <FormInputTextV2
                    control={control}
                    name="startTrigger"
                    label="Start trigger"
                    noColon
                  />
                </Box>
                <Box flex={1}>
                  <FormInputTextV2
                    control={control}
                    name="ownerRole"
                    label="Owner role (optional)"
                    noColon
                  />
                </Box>
              </Stack>

              {/* <Stack
                direction="row"
                spacing={1}
                alignItems="center"
                sx={{
                  bgcolor: "rgba(0, 0, 0, 0.04)",
                  p: 1.5,
                  borderRadius: 1,
                  width: "100%",
                }}
              >
                <InfoOutlinedIcon
                  sx={{ fontSize: 18, color: "text.secondary" }}
                />
                <Typography variant="body2" color="text.secondary">
                  Manual — the Commander explicitly starts this stage
                </Typography>
              </Stack> */}

              <Stack direction="row" spacing={2}>
                <FormButtonV2
                  type="submit"
                  variant="contained"
                  disableElevation
                  label={
                    loading ? "Adding..." : IsEdit ? "Edit stage" : "Add Stage"
                  }
                  disabled={loading} // Prevent double submission
                />

                <FormButtonV2
                  variant="text"
                  color="inherit"
                  label="Cancel"
                  disabled={loading}
                  onClick={() => {
                    if (IsEdit) {
                      onClose?.();
                    } else {
                      setOpen(false);
                    }
                    reset();
                  }}
                  border={1}
                  sx={{
                    borderColor: "grey.400",
                  }}
                />
              </Stack>
            </Stack>
          </form>
        </Paper>
      )}
      
    </Box>
  );
};

export default RunbookAddStage;
