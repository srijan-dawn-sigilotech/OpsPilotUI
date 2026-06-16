import { useEffect, useState } from "react";
import { Box, Paper, Typography, Stack, Button } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { useCreateStage, useUpdateStage } from "../../hooks/stages/useStageMutation";
import {
  FormButtonV2,
  FormInputTextV2,
} from "../../components/UI/InputFields";
import { useForm } from "react-hook-form";
import { useRunbookStore } from "../../store/runbookStore";
import { useStages } from "../../hooks/stages/useStages";
import { useParams } from "react-router-dom";
import theme from "../../theme/Theme";

type RunbookAddStageProp = {
  IsEdit?: boolean;
  stageId?: number;
  IsmodelOpen?: boolean;
  initialData?: {
    title: string;
    description: string;
  };
  onClose?: () => void;
};

const RunbookAddStage = ({
  IsEdit,
  onClose,
  stageId,
  IsmodelOpen,
  initialData,
}: RunbookAddStageProp) => {
  const {  runbookId } =
    useRunbookStore();
  const {id} = useParams<{ id: string }>();
  const { refetch: fetchStages } = useStages(Number(id));
const { mutateAsync: createStage } = useCreateStage();
const { mutateAsync: updateStage } = useUpdateStage();
  const [open, setOpen] = useState(IsmodelOpen);
  const [loading, setLoading] = useState(Boolean);

  const { handleSubmit, control, reset } = useForm({
    defaultValues: {
      stageName: "",
      description: "",
      runbookId: runbookId,
    },
  });

  useEffect(() => {
    if (IsEdit && initialData) {
      reset({
        stageName: initialData.title,
        description: initialData.description,
        runbookId: runbookId,
      });
    }
  }, [initialData, IsEdit, reset, runbookId]);

  // 1. Added 'async' here
  const onSubmitHandler = async (data: any) => {
    setLoading(true);
    const payload = {
      stageName: data.stageName,
      description: data.description || "",
      runbookId: Number(runbookId),
    };
    try {
      if (IsEdit && stageId) {
        //Edit Stage
        const success = await updateStage?.({stageId, payload});
        if (success) {
          onClose?.();
          setLoading(false);
        }
      } else {
        //Add Stage
        const success = await createStage?.(payload);
        if (success) {
          setOpen(false);
          reset();
          setLoading(false);
        }
      }
      fetchStages?.();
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
              backgroundColor: theme.palette.secondary.light,
              border: "1px dashed ",
              borderColor:theme.palette.secondary.main,
              borderRadius: "8px",
              color:theme.palette.secondary.main,
              fontSize: "0.875rem",
              fontWeight: 500,
              "&:hover": {
                backgroundColor: theme.palette.secondary.contrastText,
                borderColor: theme.palette.secondary.dark,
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
            border: "2px dashed ",
            borderColor:theme.palette.primary.light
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
              <Stack>
                <Box>
                  {/* <FormInputFileV2
                    control={control}
                    name="attachments"
                    label="Attachments"
                    multiple
                    
                   
                  /> */}
                </Box>
              </Stack>
              {/* <Stack direction="row" spacing={2}>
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
              </Stack> */}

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
