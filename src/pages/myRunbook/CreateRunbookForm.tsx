import { FormInputTextV2 } from "../../components/UI/InputFields";
import type { Control } from "react-hook-form";
import CommonFormModal from "../../components/UI/CommonFormModal";
import { Grid } from "@mui/material";
import { useEffect } from "react";

type Props = {
  open: boolean;
  title: string;
  onClose: () => void;
  onSubmit: () => void;
  control: Control<any>;
  isLoading?: boolean;
  reset?: (data: any) => void; 
  defaultData?: any;
  isEdit?:boolean;
  cancelText?:string
};

export default function CreateRunbook({
  open,
  title,
  onClose,
  onSubmit,
  control,
  isLoading,
  isEdit,
  reset,
  cancelText,
  defaultData
}: Props) {
   useEffect(() => {
  if (!open||!reset) return; // Exit if reset is undefined

  if (isEdit && defaultData) {
    reset(defaultData);
  } else if (open) {
    reset({ runbookName: "", runbookDescription: "" });
  }
}, [open, defaultData, reset, isEdit])

  return (
    <CommonFormModal
      open={open}
      title={title}
      cancelText={cancelText}
      onClose={onClose}
      onSubmit={onSubmit}
      isLoading={isLoading}
    >
      <Grid container spacing={2}>
        <Grid size={12}>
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

        <Grid size={12}>
          <FormInputTextV2
            control={control}
            name="runbookDescription"
            type="text"
            label="Runbook Description"
            placeholder="Runbook Description"
            noColon
          />
        </Grid>
      </Grid>
    </CommonFormModal>
  );
}