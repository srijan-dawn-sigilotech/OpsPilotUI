import React, { useEffect } from "react";
import { getAssignedRunbooks } from "../../services/runbook";
import RunbookDataCard from "../../components/UI/runbookDataCards";
import { RUNBOOK_STATUS } from "../../constants/constants";
import MyTaskStatusFilter from "./MyTaskStatusFilter";
import { MyTaskStore } from "./myTaskStore/MyTaskStore";
import { getSimulateRunbooks } from "../../services/simulation";

const MyTask = () => {
  const [runbooks, setRunbooks] = React.useState([]);
  const [selectedStatus, setSelectedStatus] = React.useState<string>(RUNBOOK_STATUS.ACTIVE);
  const [statusCounts, setStatusCounts] = React.useState<Record<string, number>>({});
  const runbookFetchIdRef = React.useRef(0);
  const setRunbookDetails = MyTaskStore((state) => state.setRunbookDetails);
  
  const fetchInitialCounts = async () => {
    try {
      const [activeRes, completedRes, simulateRes] = await Promise.all([
        getAssignedRunbooks(RUNBOOK_STATUS.ACTIVE),
        getAssignedRunbooks(RUNBOOK_STATUS.COMPLETED),
        getSimulateRunbooks(),
      ]);

      setStatusCounts({
        [RUNBOOK_STATUS.ACTIVE]: (activeRes?.data ?? []).length,
        [RUNBOOK_STATUS.COMPLETED]: (completedRes?.data ?? []).length,
        Simulate: (simulateRes?.data ?? []).length,
      });
    } catch (error) {
      console.error("Failed to fetch runbook counts:", error);
    }
  };

 const handleRunbookFetch = async (status = selectedStatus) => {
  const requestId = ++runbookFetchIdRef.current;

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

      // Update just the active filter count immediately to avoid extra refetch/jitter.
      setStatusCounts((prev) => ({
        ...prev,
        [status === "Simulate" ? "Simulate" : status]: response.data.length,
      }));
    }
  } catch (error) {
    console.error("Failed to fetch runbooks:", error);
  }
};


  useEffect(() => {
    handleRunbookFetch(selectedStatus);
  }, [selectedStatus]);

  useEffect(() => {
    fetchInitialCounts();
  }, []);

  return (
    <>
      <MyTaskStatusFilter
        selectedStatus={selectedStatus}
        onStatusChange={setSelectedStatus}
        statusCounts={statusCounts}
      />
      <RunbookDataCard data={runbooks} isMyTaskView={true} isSimulate={selectedStatus === "Simulate"}/>
    </>
  )
}

export default MyTask;
