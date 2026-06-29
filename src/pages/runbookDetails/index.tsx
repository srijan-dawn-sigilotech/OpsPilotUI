import { Box, Typography } from "@mui/material";
import { RunbookStage } from "./runbookStage/RunbookStage";
import { useParams } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import { RunbookHeader } from "../../components/UI/RunbookHeader/RunbookHeader";
import { useNavigate } from "react-router-dom";
import RunbookAddStage from "./RunbookAddStageForm";
import NotificationAppSnackbar from "../../components/UI/NotificationAppSnackbar";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import CancelIcon from "@mui/icons-material/Cancel";
import { getRunbookDetailsById, scheduleUpcomingRunbook } from "../../services/runbook";
import RunbookProgressBar from "../../components/UI/RunbookProgressBar";
import { useRunbookStore, type Gates, type Tasks } from "../../store/runbookStore";
import { useSimulationStore } from "../../store/simulateStore";
import { RUNBOOK_STATUS } from "../../constants/constants";
import { useTasks } from "../../hooks/tasks/useTasks";
import { useGates } from "../../hooks/gates/useGates";
import { useStages } from "../../hooks/stages/useStages";
import { RunbookAIChat } from "./RunbookAIChatbot";
import theme from "../../theme/Theme";

 const RunbookDetails = () => {
  const [data, setData] = useState<any>(null);
  const [runbookStatus, setRunbookStatus] = useState();
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { resetStartSimulate } = useSimulationStore();
  const { data: stageData, refetch: refetchStageData } = useStages(Number(id));
  const { data: taskData, refetch: refetchTaskData } = useTasks(Number(id));
   const { data: gateData, refetch: refetchGateData } = useGates(Number(id));
  const [presentRunbookStatus, setPresentRunbookStatus] = useState<"ACTIVE"|"PAUSED" | "BLOCKED" | "REJECTED" | "OK">("OK");
useEffect(() => {
  let status:"ACTIVE"| "PAUSED" |"BLOCKED" | "REJECTED" | "OK" = "OK";
  const hasBlockedTask =
    taskData?.some(
      (task: Tasks) => task?.taskStatus?.statusName === "BLOCKED"
    ) || false;
  const hasRejectedGate =
    gateData?.some(
      (gate: Gates) => gate?.gateStatus === "REJECTED"
    ) || false;

  if(data?.executionPaused){
    status = "PAUSED";
  }
  else if (hasBlockedTask) {
    status = "BLOCKED";
  } 
  else if (hasRejectedGate) {
    status = "REJECTED";
  }
  else{
    status = "ACTIVE";
  }
  setPresentRunbookStatus(status);
}, [data,taskData,gateData]);

useEffect(() => {
    if (!id) return;
    setRunbookIds(Number(id));
  }, [id]);
  const [isTaskDrawerOpen, setIsTaskDrawerOpen] = useState(false);
  
  const {
    fetchUsers,
    users,
    stages: allStage,
    setRunbookIds,
    fetchCommender,
    
  } = useRunbookStore();
  const setTasks = useRunbookStore((s) => s.setTasks);
  const setGates = useRunbookStore((s) => s.setGates);
  const setStages = useRunbookStore((s) => s.setStages)
  const handleSchedule = async (payload: any) => {
    try {
      await scheduleUpcomingRunbook(payload);
      setSnack("Schedule Runbook successfully!", true);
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
        setRunbookStatus(response.data.runbookStatus.statusName);
        Promise.all([
          fetchUsers(),
          fetchCommender(),
        ]);
        refetchTaskData();
        refetchGateData();
        refetchStageData();
      } catch (error) {
        console.error("Failed to fetch runbook details:", error);
      }
    };
    runbookDetails();
  }, [id]);

  useEffect(() => {
  if (taskData) {
    setTasks(taskData); 
  }
}, [taskData]);

 useEffect(() => {
  if (gateData) {
    setGates(gateData); 
  }
}, [gateData]);

 useEffect(() => {
  if (stageData) {
    setStages(stageData); 
  }
}, [stageData]);

  const { tasks, snack, closeSnack, setSnack } = useRunbookStore();
  const allSimsLocked = tasks.every(
    task => task.simStatus?.toUpperCase() === 'LOCKED'
  );

  const readiness = useMemo(() => {
    if (!tasks?.length) return 0;
    const totalTasks = tasks.length;

    const completed = tasks.filter((t: any) => {
      if (!t.simFeedback) return false;
      const lines = t.simFeedback.split("\n").slice(0, 3);

      return lines.every((line: string) => {
        const parts = line.split(" — ");
        const answer = parts.slice(1).join(" — ").trim();
        return answer === "YES";
      });
    }).length;

    return Math.round((completed / totalTasks) * 100);
  }, [tasks]);

  return (
    <>
      <Box
        sx={{
          p: {xs:0,md:2,lg:2},
          height: "100%",
          maxHeight: "90vh", 
          overflowY: "auto",
        }}
      >
        {data && users && (
          <RunbookHeader
            runbookId={id}
            runbookData={data}
            title={data.runbookName}
            presentRunbookStatus={presentRunbookStatus}
            status={data.runbookStatus.statusName}
            description={data.description}
            onBack={() => {
              navigate(-1);
              resetStartSimulate();
            }}
            scheduleRunbook={handleSchedule}
            isSimulating={data.isSimulating}
          />
        )}

        {runbookStatus === RUNBOOK_STATUS.READY && (
          <Box sx={{ px: 2, pt: 2 }}>
            <Typography
              variant="body2"
              sx={{ mb: 1, fontWeight: 600, color: theme.palette.grey[900] }}
            >
              Simulation Readiness :{" "}
              <Box component="span" sx={{ display: "inline-flex", ml: 1 }}>
                <RunbookProgressBar value={readiness} />
              </Box>
            </Typography>
          </Box>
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
                    setIsTaskDrawerOpen={setIsTaskDrawerOpen}
                    allSimsLocked={allSimsLocked}
                  />
                </Box>
              </>
            );
          })}

          {runbookStatus === RUNBOOK_STATUS.DRAFT && (
            <RunbookAddStage IsEdit={false} IsmodelOpen={false} />
          )}
        </Box>
        {!isTaskDrawerOpen && (
          <RunbookAIChat runbookId={Number(id)} />
        )}
        <NotificationAppSnackbar
          openSnackbar={snack.open}
          onClose={closeSnack}
          messageSnackBar={snack.message}
          backgroundcolor={snack.isSuccess ? theme.palette.runbookStatuses.approve.bg : theme.palette.runbookStatuses.reject.bg}
          icon={snack.isSuccess ? CheckCircleOutlineIcon : CancelIcon}
        />
      </Box>
    </>
  );
};

export default RunbookDetails;
