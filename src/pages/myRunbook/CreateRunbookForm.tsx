import { FormInputDate, FormInputTextV2 } from "../../components/UI/InputFields";
import type { Control } from "react-hook-form";
import CommonFormModal from "../../components/UI/CommonFormModal";
import { Grid } from "@mui/material";

type Props = {
  open: boolean;
  title: string;
  onClose: () => void;
  onSubmit: () => void;
  control: Control<any>;
  isLoading?: boolean;
};

export default function CreateRunbook({
  open,
  title,
  onClose,
  onSubmit,
  control,
  isLoading
}: Props) {
  
  return (
    <CommonFormModal
      open={open}
      title={title}
      onClose={onClose}
      onSubmit={onSubmit}
      isLoading={isLoading}
    >
      <Grid container spacing={2}>
        <Grid item size={12}>
          <FormInputTextV2
            control={control}
            name="runbookName"
            type="text"
            label="Runbook Name"
            placeholder="Runbook Name"
            rules={{ required: "Please enter runbook name" }}
            required
            noColon
          />
        </Grid>

        <Grid item size={12}>
          <FormInputTextV2
            control={control}
            name="runbookDescription"
            type="text"
            label="Runbook Description"
            placeholder="Runbook Description"
            rules={{ required: "Please enter runbook description" }}
            required
            noColon
          />
        </Grid>

        <Grid item xs={12} md={6}>
          <FormInputDate
            control={control}
            name="startDate"
            label="Start date"
            rules={{ required: "Please select start date" }}
            required
            noColon
          />
        </Grid>

        <Grid item xs={12} md={6}>
          <FormInputDate
            control={control}
            name="estimatedEndDate"
            label="Estimated end date"
            rules={{ required: "Please select estimated end date" }}
            required
            noColon
          />
        </Grid> 
      </Grid>
    </CommonFormModal>
  );
}