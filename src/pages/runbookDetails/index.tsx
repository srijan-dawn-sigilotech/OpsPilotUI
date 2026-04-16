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
import axios from "axios";
import { getRunbookDetailsById, scheduleUpcomingRunbook } from "../../services/runbook";
import { getAllStage, postRunbookStage, editStageById, deleteStageById } from "../../services/stage";
import { getAllTask, postRunbookTask, editTaskById, deleteTaskById } from "../../services/task";
import { getAllGates, postRunbookGate, editGateById, deleteGateById } from "../../services/gate";
import { getUsersByCompanyId } from "../../services/user";
import { meService } from "../../services/login";
import type { User } from "../UserOnbording";

export const RunbookDetails = () => {
  const [data, setData] = useState<any>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [allTask, setAllTask] = useState<any>(null);
  const [allGate, setAllGate] = useState<any>(null);
  const { id } = useParams<{ id: string }>();
  const [allStage, setAllStage] = useState<any[]>([]);
  const navigate = useNavigate();

  //Snack handle
  const [snack, setSnack] = useState({ open: false, message: "", isSuccess: true });
  const handleSnackClose = () => setSnack(prev => ({ ...prev, open: false }));

  // 2. Helper to handle errors centrally
  const handleError = (error: any) => {
    let msg = "An error occurred";
    if (axios.isAxiosError(error)) msg = error.response?.data?.message || error.message;
    setSnack({ open: true, message: msg, isSuccess: false });
  };

  //Users-----
  const fetchUsers = async () => {
      try {
        const meRes = await meService();
        const companyId = meRes.data.user.company.companyId;
        const usersRes = await getUsersByCompanyId(companyId);
        setUsers(usersRes.data);
        //console.log(usersRes.data)
      } catch (error) {
        console.error("Failed to fetch users:", error);
      }
    };
  
    //runbook Schedule
    const handleSchedule = async (payload:any) => {
      try {
        await scheduleUpcomingRunbook(payload)
        setSnack({ open: true, message: "Schedule Runbook successfully!", isSuccess: true });
      }catch (error) {
        console.error("Failed to fetch users:", error);
      }
    }

  // Stage Crud----------------------
  const fetchStages = async () => {
    if (!id) return;
    try {
      const res = await getAllStage(Number(id));
      setAllStage(res.data);
    } catch (error) {
      console.error("Failed to fetch stages:", error);
    }
  };
   const handlePostStage = async (payload: any) => {
    try {
      await postRunbookStage(payload);
      setSnack({ open: true, message: "Stage created successfully!", isSuccess: true });
      fetchStages();
    } catch (error) {
      handleError(error);
    }
  };
  const handlePutStage = async (taskId: number, payload: any) => {
    try {
      await editStageById(taskId, payload);
      setSnack({ open: true, message: "Stage updated successfully!", isSuccess: true });
      fetchStages(); 
    } catch (error) {
      handleError(error);
    }
  };

  const handleDeleteStage = async (stageId: number) => {
    try {
      await deleteStageById(stageId);
      setSnack({ open: true, message: "Stage deleted successfully!", isSuccess: true });
      fetchStages(); // Refresh list after deletion
      fetchTasks(); // Refresh tasks in case they were linked
      fetchGates();
    } catch (error) {
      handleError(error);
    }
  };
  // Stage Crud----------------------

  //Task Crud--------------------------
  const fetchTasks = async () => {
    if (!id) return;
    try {
      const res = await getAllTask(Number(id));
      
      setAllTask(res.data);
      fetchGates();
    } catch (error) {
      console.error("Failed to fetch stages:", error);
    }
  };
  const handlePostTask = async (payload: any) => {
    try {
      await postRunbookTask(payload);
      setSnack({ open: true, message: "Task created successfully!", isSuccess: true });
      fetchTasks();
    } catch (error) {
      handleError(error);
    }
  };
  const handlePutTask = async (taskId: number, payload: any) => {
    try {
      await editTaskById(taskId, payload);
      setSnack({ open: true, message: "Task updated successfully!", isSuccess: true });
      fetchTasks(); // Refresh the list
    } catch (error) {
      handleError(error);
    }
  };
  const handleDeleteTask = async (taskId: number) => {
    try {
      await deleteTaskById(taskId);
      setSnack({ open: true, message: "Task deleted successfully!", isSuccess: true });
      fetchTasks();
      fetchGates();
    } catch (error) {
      handleError(error);
    }
  };
  //Task Crud--------------------------

  //Gate Crud------------------------
  const fetchGates = async () => {
    if (!id) return;
    try {
      const res = await getAllGates(Number(id));
      setAllGate(res.data);
    } catch (error) {
      console.error("Failed to fetch stages:", error);
    }
  };
  // fetchGates();
  // console.log(allGate)
   const handlePostGate = async (payload: any) => {
    try {
      await postRunbookGate(payload);
      setSnack({ open: true, message: "Gate created successfully!", isSuccess: true });
      fetchTasks();
      fetchGates();
    } catch (error) {
      handleError(error);
    }
  };
  const handlePutGate = async (gateId: number, payload: any) => {
    try {
      await editGateById(gateId, payload);
      setSnack({ open: true, message: "Gate updated successfully!", isSuccess: true });
      fetchTasks(); // Refresh the list
      fetchGates();
    } catch (error) {
      handleError(error);
    }
  };
   const handleDeleteGate = async (gateId: number) => {
    try {
      await deleteGateById(gateId);
      setSnack({ open: true, message: "Gate deleted successfully!", isSuccess: true });
      fetchTasks();
      fetchGates();
    } catch (error) {
      handleError(error);
    }
  };
 //Gate Crud------------------------


  useEffect(() => {
    const runbookDetails = async () => {
      if (!id) return;
      try {
        const response = await getRunbookDetailsById(id);
        setData(response.data);
        fetchStages();
        fetchTasks();
        fetchUsers();
        await console.log(users);
      } catch (error) {
        console.error("Failed to fetch runbook details:", error);
      }
    };
    runbookDetails();
  }, [id]);
  console.log(users);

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
                  runbookId={Number(id)}
                  stageId={item.stageId}
                  taskData={allTask || []}
                  gateData={allGate || [] }
                  //Stage Crud-------------
                  fetchStages={fetchStages}
                  onDelete={handleDeleteStage}
                  onPostStage={handlePostStage}
                  onPutStage={handlePutStage}
                  // Task Crud---------------
                  fetchTasks={fetchTasks}
                  onDeleteTask={handleDeleteTask}
                  onPostTasks={handlePostTask}
                  onPutTasks={handlePutTask}
                  
                  // Gate Crud------------
                  fetchGates={fetchGates}
                  onPostGate={handlePostGate}
                  onPutGate={handlePutGate}
                  onDeleteGate={handleDeleteGate}
                  
                  //user of company
                  users={users||[]}
                 
                />
              </Box>
            </>
          );
        })}
        {/* <RunbookAddStage runbookid={Number(id)} onStageAdded={fetchStages}/> */}
        <RunbookAddStage
          runbookid={Number(id)}
          onStageAdded={() => {
            fetchStages();
          }}
          IsEdit={false}
          IsmodelOpen={false}
          onPostStage={handlePostStage}
        />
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
