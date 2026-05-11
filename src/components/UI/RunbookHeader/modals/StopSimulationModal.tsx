import { Typography } from "@mui/material";
import CommonFormModal from "../../CommonFormModal";

type Props = {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
};

export const StopSimulationModal = ({
  open,
  onClose,
  onConfirm,
}: Props) => {
  return (
    <CommonFormModal
      open={open}
      title="Stop simulation"
      onClose={onClose}
      onSubmit={onConfirm}
      width={450}
      okText="Yes"
      cancelText="No"
    >
      <Typography>
        A simulation is currently in progress. <br />
        Do you want to <b>stop</b> it?
      </Typography>
    </CommonFormModal>
  );
};