import { Box } from "@mui/material";
import CommonFormModal from "../../CommonFormModal";
import { FormInputDate } from "../../InputFields";
import type{ Control, UseFormHandleSubmit } from "react-hook-form";
import dayjs from "dayjs";

type Props = {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: any) => void | Promise<void>;
  control: Control<any>;
  handleSubmit: UseFormHandleSubmit<any>;
  runbookId: number;
};

export const ScheduleRunbookModal = ({
  open,
  onClose,
  onSubmit,
  control,
  handleSubmit,
}: Props) => {
  return (
    <CommonFormModal
      open={open}
      title="Schedule Runbook"
      onClose={onClose}
      okText="Confirm Schedule"
      width={{ xs: "95vw", md: "25vw" }}
      onSubmit={handleSubmit(onSubmit)}
    >
      <Box sx={{ py: 1 }}>
        <FormInputDate
          control={control}
          name="scheduleDate"
          label="Runbook schedule Date"
          required
          shouldDisableDate={(date: any) =>
            dayjs(date).isBefore(dayjs(), "day") ||
            dayjs(date).isSame(dayjs(), "day")
          }
        />
      </Box>
    </CommonFormModal>
  );
};