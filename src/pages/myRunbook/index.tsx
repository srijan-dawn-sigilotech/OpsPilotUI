import React, { useEffect, useState } from "react";
import { Box, Button, Fab, Typography, useMediaQuery, useTheme } from "@mui/material";
import { useForm } from "react-hook-form";
import AddIcon from "@mui/icons-material/Add";
import CreateRunbook from "./CreateRunbookForm";
import dayjs, { Dayjs } from "dayjs";
import { createRunbook, getAllRunbooks, getRunbookTemplates } from "../../services/runbook";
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
  // ... add other fields if you need them
}
type RunbookStatusKey = "ACTIVE" | "COMPLETED" | "DRAFT" | "READY" | "UPCOMING";
const MyRunbook = () => {
  const {
    control,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm<RunbookFormValues>({
    defaultValues,
  });
  const [openModal, setOpenModal] = React.useState(false);
  const {fetchRunbookDetails} = useRunbookStore()
  const [_loading, setLoading] = React.useState(false);
  const [runbooks, setRunbooks] = React.useState<Runbook[]>([]);
  const [completeRunbook, setCompleteRunbook] = React.useState<Runbook[]>([]);
  const [openCreateManualModal, setOpenCreateManualModal] =
    React.useState(false);
  const [openTemplateModal, setOpenTemplateModal] = React.useState(false);
  // const [selectedStatus, setSelectedStatus] = React.useState<RunbookStatusKey>(
  //   RUNBOOK_STATUS.ACTIVE,
  // );
  const [statusFilterRefreshToken, setStatusFilterRefreshToken] =
    React.useState(0);
  const runbookFetchIdRef = React.useRef(0);
  const isMobile = useMediaQuery(useTheme().breakpoints.down("sm"));
  const [snack, setSnack] = useState({
    open: false,
    message: "",
    isSuccess: true,
  });
  const handleClose = () => setSnack((prev) => ({ ...prev, open: false }));
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [pendingTemplateId, setPendingTemplateId] = useState<number | null>(null);
  const { useRunbookTemplate, selectedFilterStatus, setSelectedFilterStatus } = useRunbookStore();
  const onCreateRunbook = async (data: RunbookFormValues) => {
    try {
      if (!data.runbookName) return;
      const payload = {
        runbookName: data.runbookName,
        description: data.runbookDescription,
        startDate: data.startDate ? dayjs(data.startDate).toISOString() : null,
        //estimatedEndDate: data.estimatedEndDate?.toISOString(),
      };
      const res = await createRunbook(payload);
      //handleRunbookFetch(selectedStatus);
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
      await useRunbookTemplate(pendingTemplateId);
      setSnack({
        open: true,
        message: "Runbook created successfully",
        isSuccess: true,
      });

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
      
    }
  };

  const handleCancelConfirm = () => {
    setConfirmOpen(false);
    setOpenTemplateModal(true);
  };

  const handleGetCompleteTemplate = async () => {
    try {
      //const res = await getAllRunbooks(statusCom);
      const res = await getRunbookTemplates()
      setCompleteRunbook(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    handleRunbookFetch(selectedFilterStatus);
  }, [selectedFilterStatus, completeRunbook]);

  return (
    <>
    <Box sx={{overflow:"hidden"}}>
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
        backgroundcolor={snack.isSuccess ? "green" : "red"}
        icon={snack.isSuccess ? CheckCircleOutlineIcon : CancelIcon}
      />

      <RunbookStatusFilter
        // selectedStatus={selectedStatus}
        // onStatusChange={setSelectedStatus}
        selectedStatus={selectedFilterStatus}
        onStatusChange={setSelectedFilterStatus}
        refreshToken={statusFilterRefreshToken}
      />
      <RunbookDataCard data={runbooks} isMyTaskView={false} />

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
            gridTemplateColumns: "repeat(2, 1fr)", // Fixed width columns (adjust 200px as needed)
            gap: 2, // Space between cards
            justifyContent: "center", // Centers the whole grid in the modal
            alignItems: "stretch",
            p: 4,
          }}
        >
          <Button
            sx={{
              textTransform: "none",
              borderRadius: "10px",
              "&:hover": {
                backgroundColor: "#cee1e3cc",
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
              bgColorIcon="#FEF9C2"
              colorIcon="#954535"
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
                backgroundColor: "#cee1e3cc",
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
              bgColorIcon="#F2F4F7"
              colorIcon="#acc7dd"
              title="Create Using Template"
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
              xs: "1fr",            // mobile
              sm: "repeat(2, 1fr)", // tablet
              md: "repeat(3, 1fr)", // laptop
            },
            "@media (min-width: 1920px)": {
              gridTemplateColumns: "repeat(4, 1fr)", // 4 Columns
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
                      backgroundColor: "#cee1e3cc",
                      boxShadow: "0px 4px 10px rgba(0,0,0,0.05)",
                    },
                  }}
                  onClick={() => {
                    setPendingTemplateId(Number(item?.runbookId));
                    // setOpenTemplateModal(false);
                    setConfirmOpen(true);
                  }}
                >
                  <HeroCards
                    icon={ViewQuiltIcon}
                    bgColorIcon="#F2F4F7"
                    colorIcon="#57a0db"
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
      </Box>
    </>
  );
};

export default MyRunbook;
