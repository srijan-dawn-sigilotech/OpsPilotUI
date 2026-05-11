import { Typography } from "@mui/material";
import CommonFormModal from "../../CommonFormModal";

type Props = {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
};

export const BackToDraftModal = ({
  open,
  onClose,
  onConfirm,
}: Props) => {
  return (
    <CommonFormModal
      open={open}
      title="Move to Draft"
      onClose={onClose}
      onSubmit={onConfirm}
      width={450}
      okText="Yes"
      cancelText="No"
    >
       <Typography>
        This action will <b>stop the simulation</b> and move the runbook back to{" "}
        <b>Draft</b> state. <br />
        <br />
        Do you want to continue?
      </Typography>
    </CommonFormModal>
  );
};