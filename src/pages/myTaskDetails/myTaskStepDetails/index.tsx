import {
  Box,
  Button,
  Divider,
  Paper,
  Tooltip,
  Typography,
} from "@mui/material";
import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { RunbookHeader } from "../../../components/UI/RunbookHeader/RunbookHeader";
import {
  getAllAssignedTasks,
  getTaskDetailsById,
} from "../../../services/task";

import FeedbackForm from "./FeedbackForm";
import {
  FormButtonV2,
  FormInputFileV2,
  FormInputTextArea,
} from "../../../components/UI/InputFields";
import { useForm } from "react-hook-form";
import { Grid } from "@mui/material";
import { RunbookStatus } from "../../../components/UI/runbookDataCards/RunbookStatus";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import BlockIcon from "@mui/icons-material/Block";
import SkipNextIcon from "@mui/icons-material/SkipNext"; // Or use FastForward
import ErrorIcon from "@mui/icons-material/Error";
import { useExecutionStore } from "../../../store/executionStore";
import { useRunbookStore } from "../../../store/runbookStore";
import { PdfViewerModal } from "../../../components/UI/PdfViewerModal";
import { useAuthStore } from "../../../store/AuthStore";
import { completeTask } from "../../../services/execution";

type Runbook = {
  runbookId: number;
  runbookName: string;
  runbookDescription: string;
  description?: string;
  executionPaused?: boolean;
  runbookStatus: {
    statusName: string;
  };
  stages?: Array<{
    stageId: number;
    stageName?: string;
    tasks?: Array<{ taskId: number }>;
  }>;
};
// const StatusEnum = {
//   NOT_STARTED: "NOT STARTED",
//   IN_PROGRESS: "IN PROGRESS",
//   BLOCKED: "BLOCKED",
//   DONE: "DONE",
//   SKIPPED: "SKIPPED",
//   FAILED: "FAILED",
// };

const BUTTON_CONFIG = [
  {
    label: "Done",
    color: "#01a27d",
    icon: <CheckCircleIcon />,
    action: "READY",
    disabled: false,
  },
  {
    label: "Blocked",
    color: "#e65100",
    icon: <BlockIcon />,
    action: "BLOCKED",
    disabled: true,
  },
  {
    label: "Skip",
    color: "#4a148c",
    icon: <SkipNextIcon />,
    action: "SKIPPED",
    disabled: true,
  },
  {
    label: "Failed",
    color: "#d32f2f",
    icon: <ErrorIcon />,
    action: "FAILED",
    disabled: true,
  },
];

export const MyTaskStepDetails = () => {
  const { id, taskId } = useParams<{ id: string; taskId: string }>();
  const [searchParams] = useSearchParams();
  const isSimulation = searchParams.get("simulate") === "true";
  const [pdfViewerModalOpen, setPdfViewerModalOpen] = useState(false);
  const [pdfFileLink, setPdfFileLink] = useState();
  const token = useAuthStore((state) => state.token);
  // const [isStartTask, setIsStartTask] = useState(false);
  // const [isCompleteTask, setIsCompleteTask] = useState(false);
  const navigate = useNavigate();
  const [runbookData, setRunbookData] = useState<Runbook | null>(null);
  const [task, setTask] = useState<any | null>(null);
  const [simTask, setSimTask] = useState<any | null>(null);
  // const [users, setUsers] = useState<User[]>([]);
  const { startTask } = useExecutionStore();
  const { fetchUsers, users } = useRunbookStore();
  const { control, getValues } = useForm({
    // defaultValues: {
    //   status: StatusEnum.NOT_STARTED,
    // },
  });

  // const handleCompleteTask = async (label: any) => {
  //   if (!taskId) return;

  //   try {
  //     const payload = {
  //       taskStatus: label,
  //       taskId: Number(taskId),
  //       feedbackOutput: getValues("feedback") || "",
  //       attachmentOutput: "",
  //     };
  //     const res = await completeTask(payload);
  //     if (res) {
  //       // setIsCompleteTask(true)
  //       await fetchTask();
  //     }
  //   } catch (error) {
  //     console.error(error);
  //   }
  // };

  const handleCompleteTask = async (label: any) => {
    if (!taskId) return;

    try {
      const formData = new FormData();

      // 🔹 Basic fields
      formData.append("taskStatus", label);
      formData.append("taskId", String(taskId));
      formData.append("feedbackOutput", getValues("feedback") || "");

      // 🔹 Files (VERY IMPORTANT)
      const files = getValues("attachments");

      if (files?.length) {
        Array.from(files).forEach((file: any) => {
          formData.append("files", file); // 👈 key depends on backend (files / attachmentOutput)
        });
      }

      const res = await completeTask(formData);

      if (res) {
        await fetchTask();
      }
    } catch (error) {
      console.error(error);
    }
  };
  useEffect(() => {
    fetchUsers();
  }, []);

  useEffect(() => {
    const fetchRunbook = async () => {
      if (!id) return;
      try {
        const response = await getAllAssignedTasks(Number(id));
        setRunbookData(response.data);
      } catch (error) {
        console.error("Failed to fetch runbook details:", error);
        setRunbookData(null);
      }
    };

    fetchRunbook();
  }, [id]);

  const fetchTask = async () => {
    if (!taskId) return;
    try {
      const response = await getTaskDetailsById(taskId);
      setTask(response.data);
    } catch (error) {
      console.error("Failed to fetch task details:", error);
      setTask(null);
    }
  };

  useEffect(() => {
    if (!isSimulation) fetchTask();
  }, [taskId, isSimulation]);

  // const handleSetStartTask = async () =>{
  //   await startTask(taskId)
  //   setIsStartTask(true)
  // }
  const refreshSimulation = async () => {
    if (!id || !taskId) return;
    try {
      const response = await getAllAssignedTasks(Number(id));
      setRunbookData(response.data);
    } catch (error) {
      console.error("Failed to refresh simulation runbook:", error);
    }
  };

  useEffect(() => {
    const resolveSimTask = async () => {
      if (!isSimulation) return;
      if (!id || !taskId) return;
      try {
        const response = await getAllAssignedTasks(Number(id));
        const payload = response.data as Runbook | undefined;
        setRunbookData(payload ?? null);

        const taskIdNum = Number(taskId);
        const stages = payload?.stages ?? [];
        for (const stage of stages) {
          const found = stage?.tasks?.find(
            (t: any) => Number(t.taskId) === taskIdNum,
          );
          if (found) {
            setSimTask(found);
            return;
          }
        }

        setSimTask(null);
      } catch (error) {
        console.error("Failed to fetch simulation task:", error);
        setSimTask(null);
      }
    };

    resolveSimTask();
  }, [id, taskId, isSimulation]);

  const assignedUserLabel = useMemo(() => {
    const assignedToId =
      task?.assignedToId ?? task?.assignedTo?.userId ?? task?.assignedTo;
    if (assignedToId == null) return "-";
    const match = users?.find(
      (u: any) => String(u.userId) === String(assignedToId),
    );
    return match?.username ?? "-";
  }, [task?.assignedTo, task?.assignedToId, users]);

  // const attachmentsLabel = useMemo(() => {
  //   const raw = task?.attachments ?? simTask?.attachments;
  //   if (raw == null) return "-";
  //   if (Array.isArray(raw)) return raw.filter(Boolean).join(", ") || "-";
  //   const s = String(raw).trim();
  //   return s || "-";
  // }, [simTask?.attachments, task?.attachments]);
  const attachments = task?.attachments ?? simTask?.attachments ?? [];
  const previousAttachments = task?.dependency?.attachmentOutput ?? [];
  const attachmentOutput = task?.attachmentOutput ?? [];

  const mergedSimTask = useMemo(() => {
    if (!isSimulation) return null;
    const base = simTask ?? {};
    return {
      taskId: Number(base.taskId ?? taskId),
      taskName: base.taskName ?? task?.taskName ?? "",
      description: base.description ?? task?.description ?? "",
      department: base.department ?? task?.department ?? "",
      duration: base.duration ?? task?.duration ?? 0,
      attachments: base.attachments ?? task?.attachments ?? "",
      desiredOutput: base.desiredOutput ?? task?.desiredOutput ?? "",
      simStatus: base.simStatus,
      simFeedback: base.simFeedback,
      simCompletedAt: base.simCompletedAt,
    };
  }, [isSimulation, simTask, task, taskId]);

  const handleStartTask = async () => {
    if (!taskId) return;
    try {
      const resp = await startTask(Number(taskId));
      if (resp) {
        await fetchTask();
      }
    } catch (error) {
      console.error(error);
    }
  };
  const handlePdfViewerModalOpen = (file: any) => {
    if (!file?.previewUrl) return;
    setPdfViewerModalOpen(true);
    setPdfFileLink(file?.previewUrl);
  };
  return (
    <>
      <Box
        sx={{
          p: 2,
          height: "100%",
          maxHeight: "90vh", // tweak if needed
          overflowY: "auto",
        }}
      >
        {runbookData && (
          <RunbookHeader
            runbookId={id}
            runbookData={runbookData}
            title={runbookData.runbookName}
            status={
              isSimulation ? "Ready" : runbookData.runbookStatus.statusName
            }
            description={runbookData.description}
            onBack={() => navigate(-1)}
            isSimulation={isSimulation}
            isMyTaskView={true}
          />
        )}

        <Box sx={{ p: 2, border: 0 }}>
          {isSimulation ? (
            mergedSimTask ? (
              <FeedbackForm task={mergedSimTask} refresh={refreshSimulation} />
            ) : (
              <Paper sx={{ p: 3, borderRadius: 3 }}>
                <Typography variant="h6" fontWeight={700}>
                  Task not found
                </Typography>
              </Paper>
            )
          ) : (
            <Paper sx={{ p: 3, borderRadius: 3 }}>
              <Box sx={{ display: "flex" }}>
                <Box sx={{ border: 0, width: "50%" }}>
                  <Typography variant="h5" fontWeight={700}>
                    {task?.taskName || "-"}
                  </Typography>

                  <Typography color="text.secondary" mt={1}>
                    {task?.description || "No description"}
                  </Typography>
                </Box>

                <Box
                  visibility={
                    task?.taskStatus.statusName === "READY" &&
                    !runbookData?.executionPaused
                      ? "visible"
                      : "hidden"
                  }
                  sx={{
                    border: 0,
                    width: "50%",
                    display: "flex",
                    justifyContent: "flex-end",
                    alignItems: "center",
                  }}
                >
                  <Tooltip title="Start Task" placement="bottom">
                    <FormButtonV2
                      variant="contained"
                      startIcon={<CheckCircleIcon />}
                      onClick={() => handleStartTask()} // Move to READY
                      sx={{
                        borderColor: "#12b528ad",
                        bgcolor: "#12b528ad",
                        color: "white",
                        boxShadow: "none",
                        "&:hover": { bgcolor: "#12b528f5", color: "white" },
                      }}
                      label={
                        <Box
                          component="span"
                          sx={{
                            display: { xs: "inline", lg: "inline" },
                            fontSize: { xs: "10px", lg: "18px" },
                          }}
                        >
                          Start Task
                        </Box>
                      }
                    />
                  </Tooltip>
                </Box>
                <Box></Box>
              </Box>
              <Divider sx={{ my: 2 }} />

              <Box sx={{ flexGrow: 1, p: 2 }}>
                <Grid
                  container
                  sx={{
                    "--Grid-borderWidth": "1px",
                    borderTop: "var(--Grid-borderWidth) solid",
                    borderLeft: "var(--Grid-borderWidth) solid",
                    borderColor: "divider",

                    "& > div": {
                      borderRight: "var(--Grid-borderWidth) solid",
                      borderBottom: "var(--Grid-borderWidth) solid",
                      borderColor: "divider",
                      p: 1.5,
                    },
                  }}
                >
                  {/* Status */}
                  <Grid size={{ xs: 12, md: 6 }}>
                    <Box display="flex" alignItems="center" gap={1}>
                      <Typography>
                        <b>Status:</b>
                      </Typography>
                      <RunbookStatus status={task?.taskStatus.statusName} />
                    </Box>
                  </Grid>

                  {/* Assigned User */}
                  <Grid size={{ xs: 12, md: 6 }}>
                    <Typography>
                      <b>Assigned User:</b> {assignedUserLabel}
                    </Typography>
                  </Grid>

                  {/* Department */}
                  <Grid size={{ xs: 12, md: 6 }}>
                    <Typography>
                      <b>Role:</b> {task?.department || "-"}
                    </Typography>
                  </Grid>

                  {/* Duration */}
                  <Grid size={{ xs: 12, md: 6 }}>
                    <Typography>
                      <b>Duration:</b> {task?.duration ?? "-"}{" "}
                      {task?.duration != null ? "min" : ""}
                    </Typography>
                  </Grid>

                  {/* Dependency */}
                  <Grid size={{ xs: 12 }}>
                    <Typography>
                      <b>Dependency:</b>{" "}
                      {task?.dependency?.dependencyName || "No Dependency"}
                    </Typography>
                  </Grid>

                  {/* Description */}
                  <Grid size={{ xs: 12 }}>
                    <Typography>
                      <b>Description:</b>{" "}
                      {task?.dependency?.description || "No Description"}
                    </Typography>
                  </Grid>

                  {/* <Grid container spacing={2}> */}
                  {/* Attachments */}
                  <Grid size={{ xs: 12, md: 6 }}>
                    <Typography mb={1}>
                      <b>Attachments of the Step {task?.taskName}:</b>
                    </Typography>

                    {attachments.length === 0 ? (
                      <Typography color="text.secondary">
                        No attachments
                      </Typography>
                    ) : (
                      <Box>
                        {attachments.map((file: any) => (
                          <Button
                            key={file.fileId}
                            sx={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                              border: "1px solid #eee",
                              p: 1,
                              borderRadius: 1,
                              mt: 1,
                              width: "100%",
                            }}
                            onClick={() => handlePdfViewerModalOpen(file)}
                          >
                            {/* Clickable file */}
                            {file.fileName}

                            {/* Optional size */}
                            {/* <Typography variant="caption" color="text.secondary">
                            {(Number(file.size) / (1024 * 1024)).toFixed(2)} MB
                          </Typography> */}
                          </Button>
                        ))}
                      </Box>
                    )}
                    <Typography m={1}>
                      <b>Required Output:</b> {task?.desiredOutput || "-"}
                    </Typography>
                  </Grid>
                  {/* {Previous Step's attachments} */}
                  <Grid size={{ xs: 12, md: 6 }}>
                    <Typography mb={1}>
                      <b> Previous Step's Attachments : </b>
                    </Typography>

                    {previousAttachments.length === 0 ? (
                      <Typography color="text.secondary">
                        No attachments
                      </Typography>
                    ) : (
                      <Box>
                        {previousAttachments.map((file: any) => (
                          <Button
                            key={file.fileId}
                            sx={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                              border: "1px solid #eee",
                              p: 1,
                              borderRadius: 1,
                              mt: 1,
                              width: "100%",
                            }}
                            onClick={() => handlePdfViewerModalOpen(file)}
                          >
                            {/* Clickable file */}
                            {file.fileName}

                            {/* Optional size */}
                            {/* <Typography variant="caption" color="text.secondary">
                            {(Number(file.size) / (1024 * 1024)).toFixed(2)} MB
                          </Typography> */}
                          </Button>
                        ))}
                      </Box>
                    )}
                    <Typography m={1}>
                      <b>Feedback outputs :</b>
                      {task?.dependency?.feedbackOutput
                        ? task.dependency.feedbackOutput
                        : " None"}
                    </Typography>
                  </Grid>
                  {/* </Grid> */}

                  {attachmentOutput.length > 0 && (
                    <Grid size={{ xs: 12 }}>
                      <Typography mb={1}>
                        <b>Attachments recently added:</b>
                      </Typography>

                      {attachmentOutput.length === 0 ? (
                        <Typography color="text.secondary">
                          No attachments
                        </Typography>
                      ) : (
                        <Box>
                          {attachmentOutput.map((file: any) => (
                            <Button
                              key={file.fileId}
                              sx={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                border: "1px solid #eee",
                                p: 1,
                                borderRadius: 1,
                                mt: 1,
                                width: "100%",
                              }}
                              onClick={() => handlePdfViewerModalOpen(file)}
                            >
                              {/* Clickable file */}
                              {file.fileName}

                              {/* Optional size */}
                              {/* <Typography variant="caption" color="text.secondary">
                            {(Number(file.size) / (1024 * 1024)).toFixed(2)} MB
                          </Typography> */}
                            </Button>
                          ))}
                        </Box>
                      )}
                      <Typography m={1}>
                        <b>Feedback outputs :</b>
                        {task?.feedbackOutput}
                        {/* {task?.feedbackOutput?.trim()
                      ? task.dependency.feedbackOutput
                      : " None"} */}
                      </Typography>
                    </Grid>
                  )}

                  {/* <Grid size={{ xs: 12 }}>
                  <Typography>
                    <b>Attachments:</b> {}
                  </Typography>
                </Grid> */}

                  {/* Feedback */}
                  <Grid
                    size={{ xs: 12 }}
                    display={
                      task?.taskStatus.statusName === "IN PROGRESS" &&
                      !runbookData?.executionPaused
                        ? "block"
                        : "none"
                    }
                  >
                    <FormInputFileV2
                      control={control}
                      name="attachments"
                      label="Attachments"
                      //existingAttachmentLen={existingAttachments.length}
                      multiple
                      isMyTaskView={true}
                      //runbookStatus={runbookStatus}
                    />

                    {/* {existingAttachments.length > 0 && (
                    <Box sx={{}}>
                      <Typography variant="subtitle2">
                        Existing Attachments
                      </Typography>

                      {existingAttachments.map((file) => (
                        <Box
                          sx={{
                            display: "flex",
                            border: "1px solid #eee",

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
                           
                            {file.fileName}
                            
                          </Button>
                          {runbookStatus === "DRAFT" ? (
                            <Button
                              color="error"
                              size="small"
                              sx={{ borderRadius: 20, width: 5 }}
                              onClick={() => {
                                handleDeleteAttachment(file.fileId);
                              }}
                            >
                              <DeleteIcon
                                sx={{ color: "#e76d40", fontSize: 20 }}
                              />
                            </Button>
                          ) : null}
                        </Box>
                      ))}
                    </Box>
                  )} */}
                  </Grid>

                  <Grid
                    size={{ xs: 12 }}
                    display={
                      task?.taskStatus.statusName === "IN PROGRESS" &&
                      !runbookData?.executionPaused
                        ? "block"
                        : "none"
                    }
                  >
                    <Typography>
                      <b></b>
                      <FormInputTextArea
                        control={control}
                        name="feedback"
                        label=""
                        placeholder="Enter step feedback"
                        rows={3}
                        noColon
                      />
                    </Typography>
                  </Grid>
                </Grid>
              </Box>

              <Box
                visibility={
                  task?.taskStatus.statusName === "IN PROGRESS" &&
                  !runbookData?.executionPaused
                    ? "visible"
                    : "hidden"
                }
                sx={{
                  flexGrow: 1,
                  p: 2,
                  display: "flex",
                  border: 0,
                  // Stack as a column on small screens, row on medium and up
                  flexDirection: { xs: "column", md: "row" },
                  gap: 2,
                }}
              >
                {BUTTON_CONFIG.map(({ label, color, icon, disabled }) => (
                  <Tooltip key={label} title={label} placement="bottom">
                    <FormButtonV2
                      variant="outlined"
                      startIcon={icon}
                      disabled={disabled}
                      onClick={() => handleCompleteTask(label)}
                      sx={{
                        borderColor: color,
                        color: color,
                        boxShadow: "none",
                        // Ensure button takes full width in mobile column view
                        width: { xs: "100%", md: "auto" },
                        justifyContent: "flex-start", // Keeps text/icon aligned left in mobile
                        fontWeight: label === "Blocked" ? "bold" : "normal",
                        "&:hover": {
                          bgcolor: color,
                          color: "white",
                          borderColor: color,
                        },
                      }}
                      label={
                        <Box
                          component="span"
                          // Ensure label is visible in mobile but follows your lg logic
                          sx={{ display: { xs: "inline", lg: "inline" } }}
                        >
                          {label}
                        </Box>
                      }
                    />
                  </Tooltip>
                ))}
              </Box>
            </Paper>
          )}
          <PdfViewerModal
            open={pdfViewerModalOpen}
            onClose={() => setPdfViewerModalOpen(false)}
            fileUrl={pdfFileLink}
            token={token ?? undefined}
          />
        </Box>
      </Box>
    </>
  );
};
