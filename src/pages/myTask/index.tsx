import React, { useEffect } from "react";
import {  Fab, useMediaQuery, useTheme } from "@mui/material";
import { useForm } from "react-hook-form";
import AddIcon from "@mui/icons-material/Add";

import  { Dayjs } from "dayjs";
import {  getAssignedRunbooks } from "../../services/runbook";
import RunbookDataCard from "../../components/UI/runbookDataCards";
import { RUNBOOK_STATUS } from "../../constants/constants";
import MyTaskStatusFilter from "./MyTaskStatusFilter";
import { MyTaskStore } from "./myTaskStore/MyTaskStore";
import { getSimulateRunbooks } from "../../services/simulation";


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

const MyTask = () => {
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
  const setRunbookDetails = MyTaskStore((state) => state.setRunbookDetails);
  

 const handleRunbookFetch = async (status = selectedStatus) => {
  const requestId = ++runbookFetchIdRef.current;
  setLoading(true);

  try {
    let response;

    if (status === "Simulate") {
      response = await getSimulateRunbooks();
    } else {
      response = await getAssignedRunbooks(status);
    }
    if (requestId !== runbookFetchIdRef.current) return;
    if (response?.data) {
      setRunbooks(response.data);
      setRunbookDetails(response.data);
    }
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
      <MyTaskStatusFilter
        selectedStatus={selectedStatus}
        onStatusChange={setSelectedStatus}
        refreshToken={statusFilterRefreshToken}
      />
      <RunbookDataCard data={runbooks} isMyTaskView={true} isSimulate={selectedStatus === "Simulate"}/>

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

export default MyTask;
