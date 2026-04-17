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

type MyTaskStageProp = {
  stageData: {
    title: string;
    description: string;
  };
  stageId: number;
  runbookId: number;
  taskData: any[]; // already filtered tasks
  users: any[];
};

export const MyTaskStage = ({
  users,
  stageData,
  stageId: _stageId,
  runbookId,
  taskData,
}: MyTaskStageProp) => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <Box sx={{ p: 2 }}>
      <Accordion
        defaultExpanded
        elevation={0}
        sx={{
          border: "1px solid #e0e0e0",
          borderRadius: "8px !important",
          "&:before": { display: "none" },
        }}
      >
        {/* HEADER */}
        <AccordionSummary
          expandIcon={<ExpandMoreIcon sx={{ fontSize: 20 }} />}
          sx={{
            backgroundColor: "#fafafa",
            borderBottom: "1px solid #e0e0e0",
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

            <Typography variant="caption" sx={{ ml: 1, color: "#8c8c8c" }}>
              {taskData.length} steps
            </Typography>
          </Box>
        </AccordionSummary>

        {/* TASK LIST */}
        <AccordionDetails sx={{ p: 0 }}>
          {taskData.map((task, index) => (
            <MyTaskStep
              key={task.taskId}
              index={index}
              title={task?.taskName}
              department={task?.department}
              priority={task?.priority}
              assignedTo={task?.assignedToId}
              duration={task?.duration}
              isLast={index === taskData.length - 1}
              users={users||[]}
              onClick={() =>
                navigate(`/mytask/${runbookId}/task/${task?.taskId}${location.search}`)
              }
            />
          ))}
        </AccordionDetails>
      </Accordion>
    </Box>
  );
};
