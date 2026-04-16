import React, { useEffect, useState } from "react";
import { Box, Button, Fab, useMediaQuery, useTheme } from "@mui/material";
import { useForm } from "react-hook-form";
import AddIcon from "@mui/icons-material/Add";
import CreateRunbook from "./CreateRunbookForm";
import dayjs, { Dayjs } from "dayjs";
import { createRunbook, getAllRunbooks } from "../../services/runbook";
import RunbookDataCard from "../../components/UI/runbookDataCards";
import { RUNBOOK_STATUS } from "../../constants/constants";
import RunbookStatusFilter from "./RunbookStatusFilter";
import NotificationAppSnackbar from "../../components/UI/NotificationAppSnackbar";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import CancelIcon from "@mui/icons-material/Cancel";
import axios from "axios";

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
  const [loading, setLoading] = React.useState(false);
  const [runbooks, setRunbooks] = React.useState([]);
  const [selectedStatus, setSelectedStatus] = React.useState<string>(RUNBOOK_STATUS.ACTIVE);
  const [statusFilterRefreshToken, setStatusFilterRefreshToken] = React.useState(0);
  const runbookFetchIdRef = React.useRef(0);
  const isMobile = useMediaQuery(useTheme().breakpoints.down("sm"));
  const [snack, setSnack] = useState({
    open: false,
    message: "",
    isSuccess: true,
  });
  const handleClose = () => setSnack((prev) => ({ ...prev, open: false }));

  const onCreateRunbook = async (data: RunbookFormValues) => {
    try {
      console.log(data);
      if (!data.runbookName ) return;
      const payload = {
        runbookName: data.runbookName,
        description: data.runbookDescription,
        startDate: data.startDate? dayjs(data.startDate).toISOString() : null,
        //estimatedEndDate: data.estimatedEndDate?.toISOString(),
      };
      console.log(payload);
      const res = await createRunbook(payload);
      handleRunbookFetch(selectedStatus);
      setStatusFilterRefreshToken((prev) => prev + 1);
      setOpenModal(false);
      reset(defaultValues);
      console.log(res);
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

  const onUpdateRunbook = async (data: RunbookFormValues) => {
    try {
      console.log(data);
      if (!data.runbookName ) return;
      const payload = {
        runbookName: data.runbookName,
        description: data.runbookDescription,
        startDate: data.startDate? dayjs(data.startDate).toISOString() : null,
        //estimatedEndDate: data.estimatedEndDate?.toISOString(),
      };
      console.log(payload);
      const res = await createRunbook(payload);
      handleRunbookFetch(selectedStatus);
      setStatusFilterRefreshToken((prev) => prev + 1);
      setOpenModal(false);
      reset(defaultValues);
      console.log(res);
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

  const handleRunbookFetch = async (status = selectedStatus) => {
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

  useEffect(() => {
    handleRunbookFetch(selectedStatus);
  }, [selectedStatus]);

  return (
    <>
      {/* Button */}
      {!isMobile && (
        <Box className="w-full flex">
          <div className="ml-auto mb-2">
            <Button
              variant="contained"
              onClick={() => setOpenModal(true)}
            >
              New Runbook
            </Button>
          </div>
        </Box>
      )}

      <CreateRunbook
        open={openModal}
        title="Create Runbook"
        onClose={() => {
          setOpenModal(false);
          reset();
        }}
        onSubmit={handleSubmit(onCreateRunbook)}
        control={control}
        isLoading={isSubmitting}
      />

      <NotificationAppSnackbar
        openSnackbar={snack.open}
        onClose={handleClose}
        messageSnackBar={snack.message}
        backgroundcolor={snack.isSuccess ? "green" : "red"}
        icon={snack.isSuccess ? CheckCircleOutlineIcon : CancelIcon}
      />

      <RunbookStatusFilter
        selectedStatus={selectedStatus}
        onStatusChange={setSelectedStatus}
        refreshToken={statusFilterRefreshToken}
      />
      <RunbookDataCard data={runbooks} isMyTaskView={false}/>

      {/* Button */}
      {isMobile && (
        <Fab
          color="primary"
          onClick={() => setOpenModal(true)}
          sx={{
            position: "fixed",
            bottom: 16, right: 16,
            zIndex: 1000,
          }}>
          <AddIcon />
        </Fab>
      )}
    </>
  )
}

export default MyRunbook;
