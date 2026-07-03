import { useEffect, useState, useRef } from "react";
import {
  Box,
  Button,
  Chip,
  Fab,
  TextField,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { useForm } from "react-hook-form";
import AddIcon from "@mui/icons-material/Add";
import CreateRunbook from "./CreateRunbookForm";
import dayjs, { Dayjs } from "dayjs";
import {
  createRunbook,
  getAllRunbooks,
  getRunbookTemplates,
  useRunbookTemplate,
} from "../../services/runbook";
import RunbookDataCard from "../../components/UI/runbookDataCards";
import { RUNBOOK_STATUS } from "../../constants/constants";
import RunbookStatusFilter from "./RunbookStatusFilter";
import NotificationAppSnackbar from "../../components/UI/NotificationAppSnackbar";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import CancelIcon from "@mui/icons-material/Cancel";
import axios from "axios";
import CommonFormModal from "../../components/UI/CommonFormModal";
import HeroCards from "../../components/UI/HeroCards";
import EditNoteIcon from "@mui/icons-material/EditNote";
import ViewQuiltIcon from "@mui/icons-material/ViewQuilt";
import { useRunbookStore } from "../../store/runbookStore";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import { getAIResponse } from "../../services/AI-chatbot";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../../routes/Routes";
import theme from "../../theme/Theme";

type RunbookFormValues = {
  runbookName: string;
  runbookDescription: string;
  startDate: Dayjs | null;
  estimatedEndDate: Dayjs | null;
};
const defaultValues: RunbookFormValues = {
  runbookName: "",
  runbookDescription: "",
  startDate: null,
  estimatedEndDate: null,
};
interface Runbook {
  runbookId: number;
  runbookName: string;
  runbookStatus: { statusId: number; statusName: string };
  runbookDescription: string;
}

const MyRunbook = () => {
  const {
    control,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm<RunbookFormValues>({ defaultValues });
  const [openAIModal, setOpenAIModal] = useState(false);
  const [aiPrompt, setAIPrompt] = useState("");
  const [_aiResponse, setAIResponse] = useState("");
  const [isGeneratingRunbook, setIsGeneratingRunbook] = useState(false);
  const [loadingMessageIndex, setLoadingMessageIndex] = useState(0);
  const loadingMessages = [
    "Analyzing requirements...",
    "Designing workflow structure...",
    "Generating stages...",
    "Creating tasks and dependencies...",
    "Optimizing execution flow...",
    "Finalizing runbook...",
  ];

  const [openModal, setOpenModal] = useState(false);
  const [_loading, setLoading] = useState(false);
  const [runbooks, setRunbooks] = useState<Runbook[]>([]);
  const [completeRunbook, setCompleteRunbook] = useState<Runbook[]>([]);
  const [openCreateManualModal, setOpenCreateManualModal] = useState(false);
  const [openTemplateModal, setOpenTemplateModal] = useState(false);
  const [statusFilterRefreshToken, setStatusFilterRefreshToken] = useState(0);
  const [templateIds, setTemplateIds] = useState<number[]>([]);
  const [snack, setSnack] = useState({
    open: false,
    message: "",
    isSuccess: true,
  });
  const runbookFetchIdRef = useRef(0);
  const isMobile = useMediaQuery(useTheme().breakpoints.down("sm"));
  const handleClose = () => setSnack((prev) => ({ ...prev, open: false }));
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [pendingTemplateId, setPendingTemplateId] = useState<number | null>(
    null,
  );
  const { selectedFilterStatus, setSelectedFilterStatus, fetchCounts } =
    useRunbookStore();
  const navigate = useNavigate();

  const extractRunbookIdFromAIResponse = (data: any): number | null => {
    const parsedId = Number(data?.runbookId);
    return Number.isFinite(parsedId) ? parsedId : null;
  };

  const navigateToCreatedRunbook = (data: any) => {
    const createdRunbookId = extractRunbookIdFromAIResponse(data);

    if (createdRunbookId) {
      navigate(ROUTES.runbookDetails.replace(":id", String(createdRunbookId)));
      return true;
    }

    return false;
  };

  const onCreateRunbook = async (data: RunbookFormValues) => {
    try {
      if (!data.runbookName) return;
      const payload = {
        runbookName: data.runbookName,
        description: data.runbookDescription,
        startDate: data.startDate ? dayjs(data.startDate).toISOString() : null,
      };
      const res = await createRunbook(payload);
      navigateToCreatedRunbook(res.data);
      handleRunbookFetch(selectedFilterStatus);
      setStatusFilterRefreshToken((prev) => prev + 1);
      setOpenModal(false);
      reset(defaultValues);
      setSnack({
        open: true,
        message: res?.data?.message || "Runbook created successfully!",
        isSuccess: true,
      });
    } catch (error) {
      let errorMessage;
      if (axios.isAxiosError(error)) {
        errorMessage =
          error.response?.data?.message || "An unexpected error occurred";
      } else if (error instanceof Error) {
        errorMessage = error.message;
      }

      setSnack({
        open: true,
        message: errorMessage,
        isSuccess: false,
      });
    }
  };

  const handleRunbookFetch = async (status = selectedFilterStatus) => {
    const requestId = ++runbookFetchIdRef.current;
    try {
      setLoading(true);
      const data = await getAllRunbooks(status);
      if (requestId !== runbookFetchIdRef.current) return;
      setRunbooks(data.data);
    } catch (error) {
      console.error("Failed to fetch runbooks:", error);
    } finally {
      if (requestId === runbookFetchIdRef.current) {
        setLoading(false);
      }
    }
  };

  const handleConfirmCreate = async () => {
    if (!pendingTemplateId) return;

    try {
      const res = await useRunbookTemplate(pendingTemplateId);
      setSnack({
        open: true,
        message: "Runbook created successfully",
        isSuccess: true,
      });
      navigateToCreatedRunbook(res.data);
      setStatusFilterRefreshToken((prev) => prev + 1);
      handleRunbookFetch();
    } catch (err) {
      setSnack({
        open: true,
        message: "Failed to create runbook",
        isSuccess: false,
      });
    } finally {
      setSelectedFilterStatus(RUNBOOK_STATUS.DRAFT);
      setConfirmOpen(false);
      setOpenTemplateModal(false);
      setPendingTemplateId(null);
      setIsGeneratingRunbook(false);
    }
  };

  const handleCancelConfirm = () => {
    setConfirmOpen(false);
    setOpenTemplateModal(true);
  };

  const handleGetCompleteTemplate = async () => {
    try {
      const res = await getRunbookTemplates();
      setCompleteRunbook(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleGenerateRunbookUsingAI = async () => {
    if (!aiPrompt.trim()) {
      setSnack({
        open: true,
        message: "Please enter a prompt to generate a runbook.",
        isSuccess: false,
      });
      return;
    }
    try {
      setIsGeneratingRunbook(true);
      const res = await getAIResponse(
        "Create a Professional Runbook based on the Following Prompt: " +
          aiPrompt,
      );
      setAIResponse(res.data);
      await fetchCounts();
      setSnack({
        open: true,
        message: "Runbook Generated Successfully Using AI",
        isSuccess: true,
      });
      const didNavigate = navigateToCreatedRunbook(res.data?.data);
      setOpenAIModal(false);
      setOpenModal(false);
      if (!didNavigate) {
        console.warn("AI runbook creation did not return a runbook id");
      }
    } catch (error) {
      console.error("Failed to Generate Runbook Using AI:", error);
      setSnack({
        open: true,
        message: "Failed to Generate Runbook Using AI:",
        isSuccess: false,
      });
    } finally {
      setIsGeneratingRunbook(false);
    }
  };

  useEffect(() => {
    if (!isGeneratingRunbook) return;

    const interval = setInterval(() => {
      setLoadingMessageIndex((prev) => (prev + 1) % loadingMessages.length);
    }, 1800);

    return () => clearInterval(interval);
  }, [isGeneratingRunbook]);

  useEffect(() => {
    handleRunbookFetch(selectedFilterStatus);
  }, [selectedFilterStatus, completeRunbook]);

  useEffect(() => {
    const handleGetCompleteTemplate = async () => {
      try {
        const res = await getRunbookTemplates();
        setTemplateIds(res.data);
      } catch (error) {
        console.error(error);
      }
    };
    handleGetCompleteTemplate();
  }, []);

  return (
    <>
      <Box sx={{ overflow: "hidden" }}>
        {/* Button */}
        {!isMobile && (
          <Box className="w-full flex pr-5">
            <div className="ml-auto mb-2">
              <Button variant="contained" onClick={() => setOpenModal(true)}>
                New Runbook
              </Button>
            </div>
          </Box>
        )}

        <NotificationAppSnackbar
          openSnackbar={snack.open}
          onClose={handleClose}
          messageSnackBar={snack.message}
          backgroundcolor={snack.isSuccess ? "#12b53e" : "#db2323"}
          icon={snack.isSuccess ? CheckCircleOutlineIcon : CancelIcon}
        />

        <RunbookStatusFilter
          selectedStatus={selectedFilterStatus}
          onStatusChange={setSelectedFilterStatus}
          refreshToken={statusFilterRefreshToken}
        />
        <RunbookDataCard data={runbooks} isMyTaskView={false} templateIds={templateIds} />

        {/* Button */}
        {isMobile && (
          <Fab
            color="primary"
            onClick={() => setOpenModal(true)}
            sx={{
              position: "fixed",
              bottom: 16,
              right: 16,
              zIndex: 1000,
            }}
          >
            <AddIcon />
          </Fab>
        )}

        <CommonFormModal
          open={openModal}
          title="Create Runbook"
          onClose={() => setOpenModal(false)}
          okText="Create"
          width={{ xs: "95vw", md: "60vw", lg: "40vw" }}
        >
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: 2,
              justifyContent: "center",
              alignItems: "stretch",
              p: 4,
            }}
          >
            <Button
              sx={{
                textTransform: "none",
                borderRadius: "10px",
                "&:hover": {
                  backgroundColor: theme.palette.secondary.light,
                  boxShadow: "0px 4px 10px rgba(0,0,0,0.05)",
                },
              }}
              onClick={() => {
                setOpenCreateManualModal(true);
                setOpenModal(false);
              }}
            >
              <HeroCards
                icon={EditNoteIcon}
                bgColorIcon={theme.palette.runbookStatuses.upcoming.bg}
                colorIcon={theme.palette.runbookStatuses.upcoming.main}
                title="Create Manually"
                iconPosition="top"
                iconSize="50px"
              />
            </Button>

            <Button
              sx={{
                textTransform: "none",
                borderRadius: "10px",
                "&:hover": {
                  backgroundColor: theme.palette.secondary.light,
                  boxShadow: "0px 4px 10px rgba(0,0,0,0.05)",
                },
              }}
              onClick={() => {
                setOpenTemplateModal(true);
                setOpenModal(false);
                handleGetCompleteTemplate();
              }}
            >
              <HeroCards
                icon={ViewQuiltIcon}
                bgColorIcon={theme.palette.runbookStatuses.ready.bg}
                colorIcon={theme.palette.primary.light}
                title="Create Using Template"
                iconPosition="top"
                iconSize="50px"
              />
            </Button>

            <Button
              sx={{
                textTransform: "none",
                borderRadius: "10px",
                gridColumn: "1/ -1",
                width: "50%",
                justifySelf: "center",
                "&:hover": {
                  backgroundColor: theme.palette.secondary.light,
                  boxShadow: "0px 4px 10px rgba(0,0,0,0.05)",
                },
              }}
              onClick={() => {
                setOpenAIModal(true);
                setOpenModal(false);
              }}
            >
              <HeroCards
                icon={AutoAwesomeIcon}
                bgColorIcon={theme.palette.runbookStatuses.aiTextColor.bg}
                colorIcon={theme.palette.runbookStatuses.aiTextColor.main}
                title="Create Using AI"
                iconPosition="top"
                iconSize="50px"
              />
            </Button>
          </Box>
        </CommonFormModal>

        <CreateRunbook
          open={openCreateManualModal}
          title="Create Runbook"
          cancelText="Back"
          onClose={() => {
            setOpenCreateManualModal(false);
            setOpenModal(true);
            reset();
          }}
          onSubmit={handleSubmit(async (data) => {
            await onCreateRunbook(data);
            setOpenCreateManualModal(false);
            setSelectedFilterStatus(RUNBOOK_STATUS.DRAFT);
          })}
          control={control}
          isLoading={isSubmitting}
        />

        <CommonFormModal
          open={openTemplateModal}
          title="Create Runbook from template"
          onClose={() => {
            (setOpenTemplateModal(false), setOpenModal(true));
          }}
          okText="Create"
          cancelText="Back"
          width={{ xs: "95vw", md: "60vw", lg: "60vw" }}
        >
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(2, 1fr)",
                md: "repeat(3, 1fr)",
              },
              "@media (min-width: 1920px)": {
                gridTemplateColumns: "repeat(4, 1fr)",
              },
              gap: 2,
              p: 2,

              overflowY: "auto",
            }}
          >
            {completeRunbook.map((item) => {
              return (
                <>
                  <Button
                    key={item?.runbookId}
                    sx={{
                      textTransform: "none",
                      borderRadius: "10px",

                      "&:hover": {
                        backgroundColor: theme.palette.secondary.light,
                        boxShadow: "0px 4px 10px rgba(0,0,0,0.05)",
                      },
                    }}
                    onClick={() => {
                      setPendingTemplateId(Number(item?.runbookId));
                      setConfirmOpen(true);
                    }}
                  >
                    <HeroCards
                      icon={ViewQuiltIcon}
                      bgColorIcon={theme.palette.runbookStatuses.ready.bg}
                      colorIcon={theme.palette.primary.light}
                      title={item.runbookName}
                      description={item.runbookDescription}
                      height="180px"
                    />
                  </Button>
                </>
              );
            })}
          </Box>
        </CommonFormModal>

        <CommonFormModal
          open={confirmOpen}
          onClose={handleCancelConfirm}
          title="Confirm Creation"
          onSubmit={handleConfirmCreate}
          okText="Yes"
          cancelText="Cancel"
        >
          <Typography>
            Are you sure you want to create a runbook using this template ?
          </Typography>
        </CommonFormModal>

        <CommonFormModal
          open={openAIModal}
          title={
            isGeneratingRunbook
              ? "Generating Runbook"
              : "Create Runbook Using AI"
          }
          hideFooter={isGeneratingRunbook}
          onClose={() => {
            if (isGeneratingRunbook) return;
            setOpenAIModal(false);
            setOpenModal(true);
          }}
          okText={isGeneratingRunbook ? undefined : "Generate"}
          cancelText={isGeneratingRunbook ? undefined : "Back"}
          onSubmit={handleGenerateRunbookUsingAI}
          width={{ xs: "95vw", md: "60vw", lg: "50vw" }}
        >
          {isGeneratingRunbook ? (
            <Box
              sx={{
                minHeight: 350,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                gap: 3,
                py: 4,
              }}
            >
              <Box
                sx={{
                  width: 90,
                  height: 90,
                  borderRadius: "50%",
                  background: `linear-gradient(135deg, 
                    ${theme.palette.runbookStatuses.aiTheme.main}, 
                    ${theme.palette.runbookStatuses.aiTheme.bg}
                  )`,
                  position: "relative",
                  animation: "aiPulse 2s ease-in-out infinite",

                  "&::before": {
                    content: '""',
                    position: "absolute",
                    inset: -10,
                    borderRadius: "50%",
                    border: `2px solid ${theme.palette.runbookStatuses.aiTheme.bg}`,
                    animation: "aiRing 2s linear infinite",
                  },

                  "&::after": {
                    content: '""',
                    position: "absolute",
                    inset: -22,
                    borderRadius: "50%",
                    border: `2px solid ${theme.palette.runbookStatuses.aiTheme.main}`,
                    animation: "aiRing 2s linear infinite",
                    animationDelay: "1s",
                  },

                  "@keyframes aiPulse": {
                    "0%, 100%": {
                      transform: "scale(1)",
                    },
                    "50%": {
                      transform: "scale(1.08)",
                    },
                  },

                  "@keyframes aiRing": {
                    "0%": {
                      transform: "scale(0.8)",
                      opacity: 0.8,
                    },
                    "100%": {
                      transform: "scale(1.4)",
                      opacity: 0,
                    },
                  },
                }}
              />

              <Typography variant="h6" fontWeight={700}>
                Creating Runbook
              </Typography>

              <Typography
                key={loadingMessageIndex}
                color="text.secondary"
                sx={{
                  minHeight: 24,
                  textAlign: "center",
                  animation: "fadeMessage 0.4s ease",

                  "@keyframes fadeMessage": {
                    from: {
                      opacity: 0,
                      transform: "translateY(8px)",
                    },
                    to: {
                      opacity: 1,
                      transform: "translateY(0)",
                    },
                  },
                }}
              >
                {loadingMessages[loadingMessageIndex]}
              </Typography>

              <Box
                sx={{
                  width: "70%",
                  height: 6,
                  borderRadius: 10,
                  backgroundColor: theme.palette.grey[200],
                  overflow: "hidden",
                  position: "relative",
                }}
              >
                <Box
                  sx={{
                    position: "absolute",
                    height: "100%",
                    width: "35%",
                    borderRadius: 10,
                    background: `linear-gradient(90deg, 
                      ${theme.palette.runbookStatuses.aiTheme.main}, 
                      ${theme.palette.runbookStatuses.aiTheme.bg}
                    )`,
                    animation: "slideBar 1.5s linear infinite",

                    "@keyframes slideBar": {
                      from: {
                        left: "-35%",
                      },
                      to: {
                        left: "100%",
                      },
                    },
                  }}
                />
              </Box>
            </Box>
          ) : (
            <Box
              sx={{
                p: 2,
                display: "flex",
                flexDirection: "column",
                gap: 3,
              }}
            >
              <Typography variant="h6" fontWeight={600}>
                Describe the runbook you want to create
              </Typography>

              <Typography variant="body2" color="text.secondary">
                Provide a detailed description of the process, approvals,
                stages, tasks, dependencies, and expected workflow.
              </Typography>

              <TextField
                multiline
                minRows={6}
                fullWidth
                value={aiPrompt}
                onChange={(e) => setAIPrompt(e.target.value)}
                placeholder="Example: Create a production database migration runbook with backup, rollback strategy, stakeholder approval and validation steps."
              />

              <Typography variant="body2" fontWeight={600}>
                Examples
              </Typography>

              <Box
                sx={{
                  display: "flex",
                  gap: 1,
                  flexWrap: "wrap",
                }}
              >
                {[
                  "Production Database Migration",
                  "Kubernetes Deployment",
                  "Server Maintenance",
                  "Employee Onboarding",
                  "Disaster Recovery",
                ].map((example) => (
                  <Chip
                    key={example}
                    label={example}
                    clickable
                    onClick={() => setAIPrompt(example)}
                  />
                ))}
              </Box>
            </Box>
          )}
        </CommonFormModal>
      </Box>
    </>
  );
};

export default MyRunbook;
