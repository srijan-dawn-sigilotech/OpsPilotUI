import * as React from "react";
import { useState } from "react";
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Box,
  Button,
  IconButton,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import { RunbookTask } from "../runbookTask/RunbookTask";
import MobileActionMenu from "../../../components/UI/runbookDataCards/MobileActionMenu";
import RunbookDrawer from "../../../components/UI/RunbookDrawer";
import RunbookAddTaskForm from "../RunbookAddTaskForm";
import AddIcon from "@mui/icons-material/Add";
import CropSquareIcon from "@mui/icons-material/CropSquare";
import CommonFormModal from "../../../components/UI/CommonFormModal";
import RunbookAddStage from "../RunbookAddStageForm";
import RunbookAddGateForm from "../RunbookAddGateForm";

type StageModalProp = {
  stageData: {
    title: string;
    description: string;
  };
  stageId: number;
  runbookId: number;
  taskData: any[];
  gateData: any[];
  users: any[];
  fetchStages: () => void;
  onPostStage: (payload: any) => Promise<void>;
  onPutStage: (id: number, payload: any) => Promise<void>;
  onDelete: (id: number) => Promise<void>;
  fetchTasks: () => void;
  onDeleteTask: (id: number) => Promise<void>;
  onPostTasks: (payload: any) => Promise<void>;
  onPutTasks: (id: number, payload: any) => Promise<void>;
  fetchGates: () => void;
  onPostGate: (payload: any) => Promise<void>;
  onPutGate: (gateId: number, payload: any) => Promise<void>;
  onDeleteGate: (id: number) => Promise<void>;
};

export const RunbookStage = ({
  users,
  stageData,
  runbookId,
  stageId,
  taskData,
  gateData,
  fetchStages,
  onPostStage,
  onPutStage,
  onDelete,
  fetchTasks,
  onDeleteTask,
  onPostTasks,
  onPutTasks,
  fetchGates,
  onPostGate,
  onPutGate,
  onDeleteGate
}: StageModalProp) => {
  // 2. Drawer State
  // const { id } = useParams<{ id: string }>();
  // const filteredTasks = taskData.filter((task) => task.stageId === stageId);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const handleCloseDrawer = () => setIsDrawerOpen(false);
  const [drawerContent, setDrawerContent] = useState<React.ReactNode>(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const handleOpenDrawer = (content: React.ReactNode) => {
    setDrawerContent(content);
    setIsDrawerOpen(true);
  };
  const handleDeleteConfirm = async () => {
    await onDelete(stageId);
    setIsDeleteModalOpen(false);
  };

  const actions = [
    {
      label: "Step",
      icon: <AddIcon />,
      onClick: () =>
        handleOpenDrawer(
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2, p: 0 }}>
            <RunbookAddTaskForm
              onClose={handleCloseDrawer}
              stageId={stageId}
              onTaskAdded={fetchTasks}
              IsEdit={false}
              onDeleteTask={onDeleteTask}
              onPostTasks={onPostTasks}
              users={users||[]}
             // onGateAdded={fetchGates}
            />
          </Box>,
        ),
    },
    {
      label: "Gate",
      icon: (
        <CropSquareIcon sx={{ transform: "rotate(45deg)", fontSize: "10px" }} />
      ),
      onClick: () => 
        handleOpenDrawer(
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2, p: 0 }}>
            <RunbookAddGateForm
              onClose={handleCloseDrawer}
              stageId={stageId}
              // onTaskAdded={fetchTasks}
              IsEdit={false}
              onPostGate={onPostGate}
              onGateAdded={fetchGates}
              onPutGate={onPutGate}
              onDeleteGate={onDeleteGate}
            />
          </Box>,
        ),
    },
    {
      label: "Edit",
      isIconOnly: true,
      icon: <EditOutlinedIcon sx={{ fontSize: 18 }} />,
      onClick: () => setIsEditing(true),
    },
    {
      label: "Delete",
      isIconOnly: true,
      icon: <DeleteOutlineIcon sx={{ fontSize: 18, color: "#df5353" }} />,
      onClick: () => setIsDeleteModalOpen(true),
    },
  ];

  return (
    <Box sx={{ border: 0, p: 2, backgroundColor: "transparent" }}>
      <Accordion
        defaultExpanded
        elevation={0}
        sx={{
          border: "1px solid #e0e0e0",
          borderRadius: "8px !important",
          "&:before": { display: "none" },
        }}
      >
        {isEditing ? (
          <Box sx={{ p: 2, bgcolor: "action.hover" }}>
            <RunbookAddStage
              runbookid={runbookId}
              stageId={stageId}
              initialData={{
                title: stageData.title,
                description: stageData.description,
              }} // Pass current title here
              IsEdit={true}
              IsmodelOpen={true}
              onStageAdded={fetchStages}
              onPostStage={onPostStage}
              onPutStage={onPutStage}
              onClose={() => setIsEditing(false)}
            />
          </Box>
        ) : (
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
                sx={{ fontWeight: 700, fontSize: 16, color: "#262626" }}
              >
                {stageData.title}
              </Typography>
              <Typography variant="caption" sx={{ ml: 1, color: "#8c8c8c" }}>
                {taskData.filter((task) => task.stageId === stageId).length}{" "}
                steps
              </Typography>
            </Box>

            <Box
              onClick={(e) => e.stopPropagation()}
              sx={{
                display: { xs: "none", lg: "inline-flex" },
                alignItems: "center",
                gap: 1,
                mr: 2,
              }}
            >
              {actions.map((action, index) =>
                !action.isIconOnly ? (
                  <Button
                    key={index}
                    variant="outlined"
                    size="small"
                    onClick={action.onClick}
                    startIcon={action.icon}
                    sx={{
                      borderRadius: 10,
                      textTransform: "none",
                      color: "black",
                      borderColor: "#e0e0e0",
                      fontSize: "12px",
                      height: "28px",
                    }}
                  >
                    {action.label}
                  </Button>
                ) : (
                  <IconButton
                    key={index}
                    size="small"
                    onClick={action.onClick}
                    sx={{
                      border: "1px solid #e0e0e0",
                      borderRadius: 1,
                      width: "28px",
                      height: "28px",
                    }}
                  >
                    {action.icon}
                  </IconButton>
                ),
              )}
            </Box>

            <Box
              sx={{ display: { xs: "inline", lg: "none" } }}
              onClick={(e) => e.stopPropagation()}
            >
              <MobileActionMenu
                actions={actions.map(({ label, onClick }) => ({
                  label,
                  onClick,
                }))}
              />
            </Box>
          </AccordionSummary>
        )}

        <AccordionDetails sx={{ p: 0 }}>
          {/* 4. Task Mapping Restored */}
          {/*  priority, title, index, isLast, department */}
          {taskData
            .filter((task) => task.stageId === stageId)
            .map((task, index) => (
              <RunbookTask
                key={index}
                index={index}
                title={task?.taskName}
                department={task?.department}
                priority={task?.priority}
                duration={task?.duration}
                assignedTo={task?.assignedToId}
                isLast={index === task.length - 1}
                users={users||[]}
                onClick={() =>
                  handleOpenDrawer(
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "column",
                        gap: 2,
                        p: 0,
                      }}
                    >
                      <RunbookAddTaskForm
                        users={users}
                        onClose={handleCloseDrawer}
                        stageId={stageId}
                        onTaskAdded={fetchTasks}
                        IsEdit={true}
                        onDeleteTask={onDeleteTask}
                        TaskDetails={{
                          taskId: task?.taskId,
                          taskName: task?.taskName,
                          department: task?.department,
                          priority: task?.priority,
                          duration: task?.duration,
                          description: task?.description,
                        }}
                        onPutTasks={onPutTasks}
                      />
                    </Box>,
                  )
                }
              />
            ))}
          {gateData
            .filter((gate) => gate.stageId === stageId)
            .map((gate, index) => 
              (
              <RunbookTask
                key={index}
                index={index}
                title={gate?.gateName}
                department={gate?.decisionMaker}
                
                onClick={() =>
                  handleOpenDrawer(
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "column",
                        gap: 2,
                        p: 0,
                      }}
                    >
                      <RunbookAddGateForm
                        onClose={handleCloseDrawer}
                        stageId={stageId}
                        //onTaskAdded={fetchTasks}
                        IsEdit={true}
                        //onDeleteTask={onDeleteTask}
                        GateDetails={{
                          gateId: gate?.gateId,
                          gateName: gate?.gateName,
                          decisionMaker:gate?.decisionMaker
                        }}
                        onGateAdded={fetchGates}
                        onDeleteGate={onDeleteGate}
                        onPutGate={onPutGate}
                      />
                    </Box>,
                  )
                }
              />
            ))}

          
        </AccordionDetails>
      </Accordion>

      <CommonFormModal
        open={isDeleteModalOpen}
        title="Delete Stage"
        onClose={() => setIsDeleteModalOpen(false)}
        onSubmit={handleDeleteConfirm}
        width={450}
        okText="Delete"
        // Optional: you can add a red color style to the button in the CommonFormModal logic
      >
        <Typography>
          Are you sure you want to delete the stage{" "}
          <strong>"{stageData.title}"</strong>?
          <Typography variant="body2" sx={{ mt: 1, color: "#8c8c8c" }}>
    This action will permanently delete all <strong>{taskData.filter((task) => task.stageId === stageId).length} steps</strong> within this stage. This cannot be undone.
  </Typography>
        </Typography>
      </CommonFormModal>
      {/* 5. Right-Side Drawer */}
      <RunbookDrawer isOpen={isDrawerOpen} onClose={handleCloseDrawer}>
        {drawerContent}
      </RunbookDrawer>
    </Box>
  );
};
