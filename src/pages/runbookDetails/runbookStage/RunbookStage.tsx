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
import { useRunbookStore } from "../../../store/runbookStore";

type StageModalProp = {
  stageData: {
    title: string;
    description: string;
  };
  stageId: number;
  users?: any[]; // ✅ FIX
};

export const RunbookStage = ({
  stageData,
  stageId,
  users = [], // ✅ FIX
}: StageModalProp) => {
  const {
    tasks: taskData = [], // ✅ SAFE DEFAULT
    deleteStage,
    gates: gateData = [], // ✅ SAFE DEFAULT
  } = useRunbookStore();

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [drawerContent, setDrawerContent] =
    useState<React.ReactNode>(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const handleCloseDrawer = () => setIsDrawerOpen(false);

  const handleOpenDrawer = (content: React.ReactNode) => {
    setDrawerContent(content);
    setIsDrawerOpen(true);
  };

  const handleDeleteConfirm = async () => {
    await deleteStage(stageId);
    setIsDeleteModalOpen(false);
  };

  const stageTasks = taskData.filter(
    (task) => task.stageId === stageId
  );

  const stageGates = gateData.filter(
    (gate) => gate.stageId === stageId
  );

  const actions = [
    {
      label: "Step",
      icon: <AddIcon />,
      onClick: () =>
        handleOpenDrawer(
          <RunbookAddTaskForm
            onClose={handleCloseDrawer}
            stageId={stageId}
            IsEdit={false}
          />
        ),
    },
    {
      label: "Gate",
      icon: (
        <CropSquareIcon
          sx={{ transform: "rotate(45deg)", fontSize: "10px" }}
        />
      ),
      onClick: () =>
        handleOpenDrawer(
          <RunbookAddGateForm
            onClose={handleCloseDrawer}
            stageId={stageId}
            IsEdit={false}
          />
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
      icon: (
        <DeleteOutlineIcon
          sx={{ fontSize: 18, color: "#df5353" }}
        />
      ),
      onClick: () => setIsDeleteModalOpen(true),
    },
  ];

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
        {isEditing ? (
          <Box sx={{ p: 2, bgcolor: "action.hover" }}>
            <RunbookAddStage
              stageId={stageId}
              initialData={stageData}
              IsEdit
              IsmodelOpen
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
                justifyContent: "space-between",
                width: "100%",
              },
            }}
          >
            <Box sx={{ display: "flex", alignItems: "baseline" }}>
              <Typography sx={{ fontWeight: 700 }}>
                {stageData.title}
              </Typography>
              <Typography sx={{ ml: 1, color: "#8c8c8c" }}>
                {stageTasks.length} steps
              </Typography>
            </Box>

            <Box
              onClick={(e) => e.stopPropagation()}
              sx={{ display: { xs: "none", lg: "flex" }, gap: 1 }}
            >
              {actions.map((a, i) =>
                !a.isIconOnly ? (
                  <Button
                    key={i}
                    size="small"
                    onClick={a.onClick}
                    startIcon={a.icon}
                  >
                    {a.label}
                  </Button>
                ) : (
                  <IconButton key={i} onClick={a.onClick}>
                    {a.icon}
                  </IconButton>
                )
              )}
            </Box>

            <Box
              sx={{ display: { xs: "block", lg: "none" } }}
              onClick={(e) => e.stopPropagation()}
            >
              <MobileActionMenu actions={actions} />
            </Box>
          </AccordionSummary>
        )}

        <AccordionDetails sx={{ p: 0 }}>
          {stageTasks.map((task, index) => (
            <RunbookTask
              key={task.taskId}
              index={index}
              title={task.taskName}
              department={task.department}
              priority={task.priority}
              duration={task.duration}
              assignedTo={task.assignedToId}
              isLast={index === stageTasks.length - 1} // ✅ FIX
              users={users}
              onClick={() =>
                handleOpenDrawer(
                  <RunbookAddTaskForm
                    onClose={handleCloseDrawer}
                    stageId={stageId}
                    IsEdit
                    TaskDetails={task}
                  />
                )
              }
            />
          ))}

          {stageGates.map((gate, index) => (
            <RunbookTask
              key={gate.gateId}
              index={index}
              title={gate.gateName}
              department={gate.decisionMaker}
              isLast={index === stageGates.length - 1}
              onClick={() =>
                handleOpenDrawer(
                  <RunbookAddGateForm
                    onClose={handleCloseDrawer}
                    stageId={stageId}
                    IsEdit
                    GateDetails={gate}
                  />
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
      >
        <Typography>
          Delete "{stageData.title}"?
        </Typography>
      </CommonFormModal>

      <RunbookDrawer
        isOpen={isDrawerOpen}
        onClose={handleCloseDrawer}
      >
        {drawerContent}
      </RunbookDrawer>
    </Box>
  );
};