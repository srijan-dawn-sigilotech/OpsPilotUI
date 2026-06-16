import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Box,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { MyTaskStep } from "../myTaskStep/MyTaskStep";
import { useLocation, useNavigate } from "react-router-dom";
import theme from "../../../theme/Theme";

type MyTaskStageProp = {
  stageData: {
    title: string;
    description: string;
  };
  stageId: number;
  runbookId: number;
  taskData: any[]; // already filtered tasks
  gateData?: any[];
  users: any[];
  runbookData: any;
  isSimulation?: boolean;
};

export const MyTaskStage = ({
  users,
  stageData,
  stageId: _stageId,
  runbookId,
  taskData,
  runbookData,
  gateData = [],
  isSimulation = false,
}: MyTaskStageProp) => {
  const navigate = useNavigate();
  const location = useLocation();
  //const { data: taskData, isLoading, refetch: refetchTaskData } = useTasks(Number(id));
  const totalItems = (taskData?.length ?? 0) + (gateData?.length ?? 0);

  return (
    <Box sx={{ p: 2 }}>
      <Accordion
        defaultExpanded
        elevation={0}
        sx={{
          border: "1px solid",
          borderColor:theme.palette.secondary.contrastText,
          borderRadius: "8px !important",
          "&:before": { display: "none" },
        }}
      >
        {/* HEADER */}
        <AccordionSummary
          expandIcon={<ExpandMoreIcon sx={{ fontSize: 20 }} />}
          sx={{
            backgroundColor: theme.palette.secondary.light,
            borderBottom: "1px solid ",
            borderColor:theme.palette.secondary.contrastText,
            "& .MuiAccordionSummary-content": {
              alignItems: "center",
              justifyContent: "space-between",
              width: "100%",
            },
          }}
        >
          <Box sx={{ display: "flex", alignItems: "baseline" }}>
            <Typography
              variant="subtitle2"
              sx={{ fontWeight: 700, fontSize: 16 }}
            >
              {stageData.title}
            </Typography>

            <Typography variant="caption" sx={{ ml: 1, color:theme.palette.secondary.main, }}>
              {totalItems} steps
            </Typography>
          </Box>
        </AccordionSummary>

        {/* TASK LIST */}
        <AccordionDetails sx={{ p: 0 }}>
          {taskData.map((task, index) => {
            return (
                <MyTaskStep
                  index={index}
                  title={task?.taskName}
                  department={task?.department}
                  priority={task?.priority}
                  assignedTo={task?.assignedToId}
                  duration={task?.duration}
                  simStatus={isSimulation ? task?.simStatus : undefined}
                  taskStatus={task?.taskStatus?.statusName}
                  isLast={index === totalItems - 1}
                  runbookData={runbookData}
                  users={users || []}
                  onClick={() => {
                  runbookData?.runbookStatus?.statusName === "COMPLETED"
                    ? null
                    : navigate(
                        `/mytask/${runbookId}/task/${task?.taskId}${location.search}`,
                      );
                }}
                />
              // </Box>
            );
          })}

          {gateData.map((gate, gateIndex) => {
            const index = (taskData?.length ?? 0) + gateIndex;
            return (
              <MyTaskStep
                key={gate.gateId ?? `${gate?.gateName}-${gateIndex}`}
                index={index}
                title={gate?.gateName}
                department={gate?.decisionMaker}
                assignedTo={gate?.assignedToId}
                taskStatus={gate?.gateStatus}
                duration={undefined}
                isGate
                simStatus={isSimulation ? gate?.simStatus : undefined}
                runbookData={runbookData}
                isLast={index === totalItems - 1}
                users={users || []}
                onClick={() => {
                  runbookData?.runbookStatus?.statusName === "COMPLETED"
                    ? null
                    : navigate(
                        `/mytask/${runbookId}/gate/${gate?.gateId}${location.search}`,
                      );
                }}
              />
            );
          })}
        </AccordionDetails>
      </Accordion>
    </Box>
  );
};
