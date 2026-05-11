import { Typography } from "@mui/material";
import CommonFormModal from "../../CommonFormModal";

type Props = {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
};

export const DeleteRunbookModal = ({
  open,
  onClose,
  onConfirm,
}: Props) => {
  return (
    <CommonFormModal
      open={open}
      title="Delete Runbook"
      onClose={onClose}
      onSubmit={onConfirm}
      width={450}
      okText="Yes"
      cancelText="No"
    >
      <Typography>
        Do you want to delete the <b>Runbook</b>? <br />
        All stages, tasks, and assigned users will be permanently deleted.
      </Typography>
    </CommonFormModal>
  );
};