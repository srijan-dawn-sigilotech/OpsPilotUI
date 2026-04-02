import React, { useEffect } from "react";
import { Box, Button, Fab, useMediaQuery, useTheme } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { useForm } from "react-hook-form";
import CreateRunbook from "./CreateRunbookForm";
import { Dayjs } from "dayjs";
import { createRunbook, getAllRunbooks } from "../../services/runbook";
import RunbookDataCard from "../../components/UI/runbookDataCards";
import { RUNBOOK_STATUS } from "../../constants/constants";
import RunbookStatusFilter from "./RunbookStatusFilter";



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
  const { control, handleSubmit, reset } = useForm<RunbookFormValues>({ defaultValues });
  const [openModal, setOpenModal] = React.useState(false)
  const [runbooks, setRunbooks] = React.useState([]);
  const [loading, setLoading] = React.useState(false);
  const [selectedStatus, setSelectedStatus] = React.useState<string>(RUNBOOK_STATUS.ACTIVE);
  const [statusFilterRefreshToken, setStatusFilterRefreshToken] = React.useState(0);
  const runbookFetchIdRef = React.useRef(0);
  const isMobile = useMediaQuery(useTheme().breakpoints.down("sm"));

  const onCreateRunbook = async (data: RunbookFormValues) => {
    try {
      console.log(data)
      if (!data.startDate || !data.estimatedEndDate) return;
      const payload = {
        runbookName: data.runbookName,
        description: data.runbookDescription,
        startDate: data.startDate?.format("YYYY-MM-DD"),
        estimatedEndDate: data.estimatedEndDate?.format("YYYY-MM-DD"),
      };
      console.log(payload);
      await createRunbook(payload);
      handleRunbookFetch(selectedStatus);
      setStatusFilterRefreshToken((prev) => prev + 1);
      setOpenModal(false);
      reset(defaultValues);
    } catch (error) {
      console.error("Create Runbook Error:", error);
    }
  }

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
        onClose={() => { setOpenModal(false); reset(); }}
        onSubmit={handleSubmit(onCreateRunbook)}
        control={control}
      // isLoading={isSubmitting}
      />

      <RunbookStatusFilter
        selectedStatus={selectedStatus}
        onStatusChange={setSelectedStatus}
        refreshToken={statusFilterRefreshToken}
      />
      <RunbookDataCard data={runbooks} />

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
