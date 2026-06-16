import {
  Box,
  Typography,
  Button,
  Modal,
} from "@mui/material";
import { useState } from "react";
import { FormInputTextArea } from "../../../components/UI/InputFields";
import { blockTask } from "../../../services/execution";

const modalStyle = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 500,
  bgcolor: "background.paper",
  p: 4,
  borderRadius: 3,
};

interface BlockFeedbackFormProps {
  task: any;
  open: boolean;
  onClose: () => void;
  onRefresh: () => void;
  loading: boolean,
  setLoading: (val:boolean) => void;
}

export default function BlockFeedbackForm({
  task,
  open,
  onClose,
  onRefresh,
  setLoading,
  loading
}: BlockFeedbackFormProps) {
  const [feedback, setFeedback] = useState("");
  const handleSubmit = async () => {
    if (!feedback.trim()) return;

    try {
      setLoading(true)
      await blockTask({
        taskId: task.taskId,
        feedback,
      });
      setFeedback("");
      onClose();
      onRefresh?.();
    } catch (err) {
      console.error(err);
    }
    finally {
    setLoading(false);
  }
  };

  return (
    <Modal open={open} onClose={onClose}>
      <Box sx={modalStyle}>
        <Typography variant="h6" fontWeight={600} mb={2}>
          Provide Feedback
        </Typography>

        <FormInputTextArea
          placeholder="Enter reason for blocking..."
          rows={4}
          value={feedback}
          onChange={(e: any) => setFeedback(e.target.value)}
        />

        <Box mt={3} display="flex" justifyContent="space-between">
          <Button onClick={onClose}>Cancel</Button>

          <Button
            variant="contained"
            onClick={handleSubmit}
            disabled={!feedback.trim()}
          >
            Submit
          </Button>
        </Box>
      </Box>
    </Modal>
  );
}