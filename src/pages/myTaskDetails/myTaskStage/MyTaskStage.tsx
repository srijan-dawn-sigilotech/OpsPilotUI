import * as React from "react";
import { useState } from "react";
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Box,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import RunbookDrawer from "../../../components/UI/RunbookDrawer";
import { MyTaskStep } from "../myTaskStep/MyTaskStep";
import MyTaskStepDetails from "../myTaskStep/MyTaskStepDetails";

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
  stageId,
  taskData,
}: MyTaskStageProp) => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [drawerContent, setDrawerContent] = useState<React.ReactNode>(null);

  const handleCloseDrawer = () => setIsDrawerOpen(false);

  const handleOpenDrawer = (content: React.ReactNode) => {
    setDrawerContent(content);
    setIsDrawerOpen(true);
  };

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
                handleOpenDrawer(
                  <Box sx={{ display: "flex", flexDirection: "column", p: 0 }}>
                    <MyTaskStepDetails
                      users={users}
                      onClose={handleCloseDrawer}
                      stageId={stageId}
                      IsEdit={true}
                      TaskDetails={{
                        taskId: task?.taskId,
                        taskName: task?.taskName,
                        department: task?.department,
                        priority: task?.priority,
                        duration: task?.duration,
                        description: task?.description,
                      }}
                    />
                  </Box>,
                )
              }
            />
          ))}
        </AccordionDetails>
      </Accordion>

      {/* DRAWER */}
      <RunbookDrawer isOpen={isDrawerOpen} onClose={handleCloseDrawer}>
        {drawerContent}
      </RunbookDrawer>
    </Box>
  );
};
