import { Box } from "@mui/material";
import { MyTaskStage } from "./myTaskStage/MyTaskStage";
import { useParams, useSearchParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { RunbookHeader } from "../../components/UI/RunbookHeader/RunbookHeader";
import { useNavigate } from "react-router-dom";
import { getAllAssignedTasks } from "../../services/task";
import { meService } from "../../services/login";
import { getAllGates } from "../../services/gate";
import { useRunbookStore } from "../../store/runbookStore";
interface Runbook {
  runbookId: number;
  runbookName: string;
  runbookDescription: string;
  description?: string;
  runbookStatus: {
    statusName: string;
  };
}
export const MyTaskDetails = () => {
  const { id } = useParams<{ id: string }>();
  const [data, setData] = useState<any[]>([]);
  // const [users, setUsers] = useState<User[]>([]);
  const [runbookData, setRunbookData] = useState<Runbook | null>(null);
  const [meUserId, setMeUserId] = useState<number | null>(null);
  // const [allTask, setAllTask] = useState<any[]>([]);
  const [searchParams] = useSearchParams();
  const isSimulation = searchParams.get("simulate") === "true";
  const navigate = useNavigate();
  const {fetchUsers,users}=useRunbookStore()
  // const fetchUsers = async () => {
  //   try {
  //     const meRes = await meService();
  //     const companyId = meRes.data.user.company.companyId;
  //     setMeUserId(meRes.data.user.userId);
  //     const usersRes = await getUsersByCompanyId(companyId);
  //     setUsers(usersRes.data);
  //   } catch (error) {
  //     console.error("Failed to fetch users:", error);
  //   }
  // };

  useEffect(() => {
    const runbookDetails = async () => {
      if (!id) return;
      try {
        const response = await getAllAssignedTasks(Number(id));
        let stages = response.data.stages ?? [];

        // Some backends return only tasks in `/tasks/my-tasks`; ensure assigned gates are still visible.
        const anyHasGates = stages.some((s: any) => Array.isArray(s?.gates) && s.gates.length > 0);
        if (!anyHasGates) {
          try {
            const meRes = meUserId == null ? await meService() : null;
            const effectiveMeId = meUserId ?? meRes?.data?.user?.userId ?? null;
            const gatesRes = await getAllGates(Number(id));
            const assignedGates = (gatesRes.data ?? []).filter((g: any) => {
              if (effectiveMeId == null) return true;
              const assignedToId = g?.assignedToId ?? g?.assignedTo?.userId ?? g?.assignedTo;
              return String(assignedToId) === String(effectiveMeId);
            });

            stages = stages.map((s: any) => ({
              ...s,
              gates: assignedGates.filter((g: any) => String(g?.stageId) === String(s?.stageId)),
            }));
          } catch (e) {
            console.error("Failed to fetch gates:", e);
          }
        }

        setData(stages);
        setRunbookData(response.data);

        // setAllTask(response.data.tasks);

        fetchUsers();
      } catch (error) {
        console.error("Failed to fetch runbook details:", error);
      }
    };
    runbookDetails();
  }, [id, meUserId]);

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
          status={isSimulation ? "Ready" : runbookData.runbookStatus.statusName}
          description={runbookData.description}
          onBack={() => navigate(-1)}
          isSimulation={isSimulation}
          isMyTaskView={true}
        />
      )}
      <Box>
        {data.filter((item) => {
            const taskCount = item.tasks?.length ?? 0;
            const gateCount = item.gates?.length ?? 0;
            return taskCount > 0 || gateCount > 0;
          })
          .map((item) => {
            return (
              <Box key={item.stageId}>
                <MyTaskStage
                  stageData={{
                    title: item.stageName,
                    description: item.stageDescription,
                  }}
                  runbookData={runbookData}
                  runbookId={Number(id)}
                  stageId={item.stageId}
                  taskData={item.tasks || []}
                  gateData={item.gates || []}
                  users={users || []}
                  isSimulation={isSimulation}
                />
              </Box>
            );
          })}
      </Box>
      </Box>
    </>
  );
};
