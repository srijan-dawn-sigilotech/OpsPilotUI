import { Box } from "@mui/material";
import { RunbookStage } from "./runbookStage/RunbookStage";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { RunbookHeader } from "../../components/UI/RunbookHeader";
import { useNavigate } from "react-router-dom";
import RunbookAddStage from "./RunbookAddStageForm";
import NotificationAppSnackbar from "../../components/UI/NotificationAppSnackbar";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import CancelIcon from "@mui/icons-material/Cancel";
import {
  getRunbookDetailsById,
  scheduleUpcomingRunbook,
} from "../../services/runbook";
import { useRunbookStore } from "../../store/runbookStore";

interface Snack {
  open: boolean;
  message: string;
  isSuccess: boolean;
}

export const RunbookDetails = () => {
  const [data, setData] = useState<any>(null);
  const [runbookStatus,setRunbookStatus]=useState()
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  //Snack handle
  const [snack, setSnack] = useState<Snack>({
    open: false,
    message: "",
    isSuccess: false,
  });
  const handleSnackClose = () => setSnack((prev) => ({ ...prev, open: false }));

  // 2. Helper to handle errors centrally
  // const handleError = (error: any) => {
  //   let msg = "An error occurred";
  //   if (axios.isAxiosError(error)) msg = error.response?.data?.message || error.message;
  //   setSnack({ open: true, message: msg, isSuccess: false });
  // };

  useEffect(() => {
    if (!id) return;
    setRunbookIds(Number(id));
  }, [id]);

  const {
    fetchUsers,
    users,
    stages: allStage,
    fetchStages,
    setRunbookIds,
    fetchTasks,
    fetchGates,
  } = useRunbookStore();
  //runbook Schedule
  const handleSchedule = async (payload: any) => {
    try {
      await scheduleUpcomingRunbook(payload);
      setSnack({
        open: true,
        message: "Schedule Runbook successfully!",
        isSuccess: true,
      });
    } catch (error) {
      console.error("Failed to fetch users:", error);
    }
  };

  useEffect(() => {
    const runbookDetails = async () => {
      if (!id) return;
      try {
        const response = await getRunbookDetailsById(id);
        setData(response.data);
        setRunbookStatus(response.data.runbookStatus.statusName)
        fetchStages();
        fetchTasks();
        fetchGates();
        fetchUsers();
      } catch (error) {
        console.error("Failed to fetch runbook details:", error);
      }
    };
    runbookDetails();
  }, [id]);

  return (
    <>
      {data && users && (
        <RunbookHeader
          runbookId={id}
          title={data.runbookName}
          status={data.runbookStatus.statusName}
          description={data.description}
          onBack={() => navigate(-1)}
          scheduleRunbook={handleSchedule}
          isSimulating={data.isSimulating}
        />
      )}

      <Box>
        {allStage.map((item) => {
          return (
            <>
              <Box>
                <RunbookStage
                  stageData={{
                    title: item.stageName,
                    description: item.stageDescription,
                  }}
                  stageId={item.stageId}
                  runbookStatus={runbookStatus}
                />
              </Box>
            </>
          );
        })}

        <RunbookAddStage IsEdit={false} IsmodelOpen={false} />
      </Box>
      <NotificationAppSnackbar
        key={snack.message} // Prevents animation reset
        openSnackbar={snack.open}
        onClose={handleSnackClose}
        messageSnackBar={snack.message}
        backgroundcolor={snack.isSuccess ? "#2e7d32" : "#d32f2f"}
        icon={snack.isSuccess ? CheckCircleOutlineIcon : CancelIcon}
      />
    </>
  );
};
