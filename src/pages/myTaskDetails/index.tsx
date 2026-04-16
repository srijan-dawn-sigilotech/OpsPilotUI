import { Box } from "@mui/material";
import { MyTaskStage } from "./myTaskStage/MyTaskStage";
import { useLocation, useParams, useSearchParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { RunbookHeader } from "../../components/UI/RunbookHeader";
import { useNavigate } from "react-router-dom";
import { getAllAssignedTasks } from "../../services/task";
import type { User } from "../UserOnbording";
import { meService } from "../../services/login";
import { getUsersByCompanyId } from "../../services/user";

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
  const [users, setUsers] = useState<User[]>([]);
  const [runbookData, setRunbookData] = useState<Runbook | null>(null);
 // const [allTask, setAllTask] = useState<any[]>([]);
  const [searchParams] = useSearchParams();
  const isSimulation = searchParams.get("simulate") === "true";

  const navigate = useNavigate();

  const fetchUsers = async () => {
    try {
      const meRes = await meService();
      const companyId = meRes.data.user.company.companyId;
      const usersRes = await getUsersByCompanyId(companyId);
      setUsers(usersRes.data);
    } catch (error) {
      console.error("Failed to fetch users:", error);
    }
  };

  useEffect(() => {
    const runbookDetails = async () => {
      if (!id) return;
      try {
        const response = await getAllAssignedTasks(Number(id));
        setData(response.data.stages);
        setRunbookData(response.data);
        
       // setAllTask(response.data.tasks);

        fetchUsers();
      } catch (error) {
        console.error("Failed to fetch runbook details:", error);
      }
    };
    runbookDetails();
  }, [id]);

  return (
    <>
       {runbookData && (
        <RunbookHeader
          runbookId={id}
          title={runbookData.runbookName}
          status={runbookData.runbookStatus.statusName}
          description={runbookData.description}
          onBack={() => navigate(-1)}
          isSimulation={isSimulation}
        />
      )} 
      <Box> 
        {data.map((item) => {
          return (
            <>
              <Box>
                <MyTaskStage
                  stageData={{
                    title: item.stageName,
                    description: item.stageDescription,
                  }}
                  runbookId={Number(id)}
                  stageId={item.stageId}
                  taskData={item.tasks || []}
                  users={users || []}
                />
              </Box>
            </>
          );
        })}
      </Box>
    </>
  );
};
