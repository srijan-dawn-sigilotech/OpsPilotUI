import {
  Box,
  Typography,
  Paper,
  Chip,
  Button,
  Modal,
  Stepper,
  Step,
  StepLabel,
  TextField,
  Divider,
} from "@mui/material";
import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { completeTaskSimulation } from "../../../services/simulation";
import { FormInputTextArea } from "../../../components/UI/InputFields";
import { getTaskDetailsById } from "../../../services/task";
import type { Tasks } from "../../../store/runbookStore";
import { PdfViewerModal } from "../../../components/UI/PdfViewerModal";
import { useAuthStore } from "../../../store/AuthStore";
import { RUNBOOK_STATUS } from "../../../constants/constants";
import theme from "../../../theme/Theme";


const modalStyle = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 520,
  bgcolor: "background.paper",
  p: 4,
  borderRadius: 3,
};

const MotionBox = ({ children }: any) => (
  <motion.div
    initial={{ opacity: 0, x: 30 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: -30 }}
    transition={{ duration: 0.2 }}
  >
    {children}
  </motion.div>
);

const ToggleCard = ({ label, selected, onClick }: any) => (
  <Box
    onClick={onClick}
    sx={{
      flex: 1,
      p: 1.5,
      borderRadius: 2,
      border: "1px solid",
      borderColor: selected ? "primary.main" : "grey.300",
      backgroundColor: "transparent",
      cursor: "pointer",
      textAlign: "center",
      fontWeight: 600,
      transition: "all 0.15s ease",
      "&:hover": {
        borderColor: "primary.main",
      },
    }}
  >
    {label}
  </Box>
);

export default function FeedbackForm({ task, refresh }: any) {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [taskDetails, setTaskDetails] = useState<Tasks>();
  const [existingAttachments, setExistingAttachments] = useState<any[]>([]);
  const [pdfViewerModalOpen, setPdfViewerModalOpen] = useState(false);
  const [pdfFileLink, setPdfFileLink] = useState();
  const token = useAuthStore((state) => state.token);

  const [answers, setAnswers] = useState({
    clarity: "",
    clarityNote: "",
    ownership: "",
    ownershipNote: "",
    durationType: "",
    durationValue: "",
    durationNote: "",
  });

  const [feedback, setFeedback] = useState("");

  const formatDate = (iso: string) => {
    const d = new Date(iso);
    return d.toLocaleString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  const buildFeedbackString = () => {
    const q1 = `Q1: The instructions are clear enough to execute — ${answers.clarity}${
      answers.clarityNote?.trim() ? ` (Note: ${answers.clarityNote})` : ""
    }`;
    const q2 = `Q2: I am the right person for this step — ${answers.ownership}${
      answers.ownershipNote?.trim() ? ` (Note: ${answers.ownershipNote})` : ""
    }`;

    let q3 = `Q3: Can this step be executed in estimated time — `;
    if (answers.durationType === "YES") q3 += "YES";
    if (answers.durationType === "FASTER")
      q3 += `No, faster — ${answers.durationValue} min`;
    if (answers.durationType === "LONGER")
      q3 += `No, longer — ${answers.durationValue} min`;
    if (answers.durationType === "DEPENDS")
      q3 += `Depends — ${answers.durationNote}`;

    const optional = feedback ? `Optional Feedback note — ${feedback}` : "";

    return [q1, q2, q3, optional].filter(Boolean).join("\n");
  };

  const handleSubmit = async () => {
    await completeTaskSimulation({
      taskId: task.taskId,
      feedback: buildFeedbackString(),
    });

    setOpen(false);
    setStep(0);
    setFeedback("");
    setAnswers({
      clarity: "",
      clarityNote: "",
      ownership: "",
      ownershipNote: "",
      durationType: "",
      durationValue: "",
      durationNote: "",
    });

    task.simStatus = "DONE";
    task.simFeedback = buildFeedbackString();
    task.simCompletedAt = new Date().toISOString();
    refresh();
  };

  useEffect(() => {
    const taskDetailsById = async () => {
      try {
        const res = await getTaskDetailsById(Number(task?.taskId));
        setTaskDetails(res.data);
        setExistingAttachments(res.data.attachments || []);
      } catch (error) {
        console.error(error);
      }
    };
    taskDetailsById();
    
  }, []);
  const handlePdfViewerModalOpen = (file: any) => {
    if (!file?.previewUrl) return;
    setPdfViewerModalOpen(true);
    setPdfFileLink(file?.previewUrl);
  };

  const isNextDisabled = useMemo(() => {
    if (step === 0) return !answers.clarity;

    if (step === 1) return !answers.ownership;

    if (step === 2)
      return (
        !answers.durationType ||
        ((answers.durationType === "FASTER" ||
          answers.durationType === "LONGER") &&
          !answers.durationValue) ||
        (answers.durationType === "DEPENDS" && !answers.durationNote.trim())
      );

    return false;
  }, [step, answers]);

  return (
    <Box p={3}>
      <Paper sx={{ p: 3, borderRadius: 3 }}>
        <Typography variant="h5" fontWeight={700}>
          {taskDetails?.taskName}
        </Typography>

        <Typography color="text.secondary" mt={1}>
          {taskDetails?.description || "No description"}
        </Typography>

        <Divider sx={{ my: 2 }} />

        <Box display="grid" gap={1}>
          <Typography>
            <b>Role:</b> {taskDetails?.department || "-"}
          </Typography>
          <Typography>
            <b>Estimated Duration:</b> {taskDetails?.estimatedDuration || "-"} min
          </Typography>
          <Box>
            <Typography>
              <b>Attachments:</b>
            </Typography>

            {existingAttachments.length > 0 && (
              <Box sx={{}}>
                {existingAttachments.map((file) => (
                  <Box
                    sx={{
                      display: "flex",
                      border: "1px solid ",
                      borderColor:theme.palette.secondary.contrastText,
                      justifyContent: "space-between",
                      alignItems: "center",

                      p: 1,
                      borderRadius: 1,
                      mt: 1,
                    }}
                  >
                    <Button
                      key={file.fileId}
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        textAlign: "left",
                        borderRadius: 1,
                        mt: 0,
                        width: "100%",
                      }}
                      onClick={() => handlePdfViewerModalOpen(file)}
                    >
                      {/* <a href={file.fileUrl} target="_blank" rel="noreferrer"> */}
                      {file.fileName}
                      {/* </a> */}
                    </Button>
                  </Box>
                ))}
              </Box>
            )}
          </Box>
          <Typography>
            <b>Required Output:</b> {task.desiredOutput || "-"}
          </Typography>
          <Box display="flex" gap={1} alignItems="center">
            <Typography>
              <b>Simulation Status:</b>
            </Typography>
            <Chip
              label={task.simStatus}
              sx={{
                fontWeight: 600,
                ...(task.simStatus === RUNBOOK_STATUS.ACTIVE && {
                  backgroundColor: theme.palette.runbookStatuses.active.bg, 
                  color: theme.palette.runbookStatuses.approve.main, 
                }),
                ...(task.simStatus === "DONE" && {
                  backgroundColor: theme.palette.runbookStatuses.aiTextColor.bg,
                  color: theme.palette.runbookStatuses.aiTextColor.main,
                }),
              }}
            />
          </Box>

          {task.simFeedback && (
            <Typography sx={{ whiteSpace: "pre-line" }}>
              <b>Feedback:</b>
              <br /> {task.simFeedback}
            </Typography>
          )}

          {task.simCompletedAt && (
            <Typography>
              <b>Completed At:</b> {formatDate(task.simCompletedAt)}
            </Typography>
          )}
        </Box>

        {task.simStatus === RUNBOOK_STATUS.ACTIVE && (
          <Button
            sx={{ mt: 3 }}
            variant="contained"
            onClick={() => setOpen(true)}
          >
            Feedback
          </Button>
        )}
      </Paper>

      <Modal open={open} onClose={() => setOpen(false)}>
        <Box sx={modalStyle}>
          <Stepper activeStep={step} sx={{ mb: 3 }}>
            {["Clarity", "Ownership", "Duration", "Feedback"].map((_, i) => (
              <Step key={i}>
                <StepLabel />
              </Step>
            ))}
          </Stepper>

          <AnimatePresence mode="wait">
            {step === 0 && (
              <MotionBox key="s0">
                <Typography mb={2}>
                  Instructions are clear enough to execute this task
                </Typography>

                <Box display="flex" gap={2}>
                  <ToggleCard
                    label="Yes"
                    selected={answers.clarity === "YES"}
                    onClick={() => setAnswers({ ...answers, clarity: "YES" })}
                  />
                  <ToggleCard
                    label="No"
                    selected={answers.clarity === "NO"}
                    onClick={() => setAnswers({ ...answers, clarity: "NO" })}
                  />
                </Box>
                <Box sx={{ marginTop: 2 }}>
                  {answers.clarity === "NO" ? (
                    <FormInputTextArea
                      label=""
                      placeholder="Briefly state your concerns...(Optional)"
                      rows={2}
                      value={answers.clarityNote}
                      onChange={(e: any) =>
                        setAnswers({ ...answers, clarityNote: e.target.value })
                      }
                    />
                  ) : null}
                </Box>
              </MotionBox>
            )}

            {step === 1 && (
              <MotionBox key="s1">
                <Typography mb={2}>
                  I am the right person to execute this task
                </Typography>

                <Box display="flex" gap={2}>
                  <ToggleCard
                    label="Yes"
                    selected={answers.ownership === "YES"}
                    onClick={() => setAnswers({ ...answers, ownership: "YES" })}
                  />
                  <ToggleCard
                    label="No"
                    selected={answers.ownership === "NO"}
                    onClick={() => setAnswers({ ...answers, ownership: "NO" })}
                  />
                </Box>
                <Box sx={{ marginTop: 2 }}>
                  {answers.ownership === "NO" ? (
                    <FormInputTextArea
                      label=""
                      placeholder="Briefly state your concerns...(Optional)"
                      rows={2}
                      value={answers.ownershipNote}
                      onChange={(e: any) =>
                        setAnswers({
                          ...answers,
                          ownershipNote: e.target.value,
                        })
                      }
                    />
                  ) : null}
                </Box>
              </MotionBox>
            )}

            {step === 2 && (
              <MotionBox key="s2">
                <Typography mb={2}>
                  Can it be completed in expected time ?
                </Typography>

                <Box display="flex" flexDirection="column" gap={2}>
                  {[
                    ["YES", "Yes"],
                    ["FASTER", "No, faster"],
                    ["LONGER", "No, longer"],
                    ["DEPENDS", "It depends"],
                  ].map(([value, label]) => (
                    <ToggleCard
                      key={value}
                      label={label}
                      selected={answers.durationType === value}
                      onClick={() =>
                        setAnswers({
                          ...answers,
                          durationType: value,
                          durationValue: "",
                          durationNote: "",
                        })
                      }
                    />
                  ))}

                  {(answers.durationType === "FASTER" ||
                    answers.durationType === "LONGER") && (
                    <TextField
                      label="Minutes"
                      type="number"
                      value={answers.durationValue}
                      onChange={(e) =>
                        setAnswers({
                          ...answers,
                          durationValue: e.target.value,
                        })
                      }
                    />
                  )}

                  {answers.durationType === "DEPENDS" && (
                    <FormInputTextArea
                      label="Explain"
                      rows={2}
                      value={answers.durationNote}
                      onChange={(e: any) =>
                        setAnswers({ ...answers, durationNote: e.target.value })
                      }
                    />
                  )}
                </Box>
              </MotionBox>
            )}

            {step === 3 && (
              <MotionBox key="s3">
                <Typography mb={1}>
                  Do you want to give any additional feedback ?
                </Typography>
                <FormInputTextArea
                  placeholder="Feedback"
                  rows={3}
                  value={feedback}
                  onChange={(e: any) => setFeedback(e.target.value)}
                />
              </MotionBox>
            )}
          </AnimatePresence>

          <Box mt={3} display="flex" justifyContent="space-between">
            {step === 0 ? (
              <Button onClick={() => setOpen(false)}>Cancel</Button>
            ) : (
              <Button onClick={() => setStep(step - 1)}>Back</Button>
            )}

            {step < 3 ? (
              <Button
                variant="contained"
                onClick={() => setStep(step + 1)}
                disabled={isNextDisabled}
              >
                Next
              </Button>
            ) : (
              <Button variant="contained" onClick={handleSubmit}>
                Done
              </Button>
            )}
          </Box>
        </Box>
      </Modal>
      <PdfViewerModal
        open={pdfViewerModalOpen}
        onClose={() => setPdfViewerModalOpen(false)}
        fileUrl={pdfFileLink}
        token={token ?? undefined}
      />
    </Box>
  );
}
