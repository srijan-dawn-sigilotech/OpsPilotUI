import React, { useState, useEffect } from "react";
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
import { useRunbookStore, type Gates, type Tasks } from "../../../store/runbookStore";
import ViewCompactIcon from "@mui/icons-material/ViewCompact";
import { getTaskDetailsById } from "../../../services/task";
import { useDeleteStage } from "../../../hooks/stages/useStageMutation";
import { RUNBOOK_STATUS } from "../../../constants/constants";
import { useParams } from "react-router-dom";
import { useStages } from "../../../hooks/stages/useStages";
import theme from "../../../theme/Theme";


type StageModalProp = {
  stageData: {
    title: string;
    description: string;
  };
  stageId: number;
  runbookStatus?: string;
  setIsTaskDrawerOpen: (open: boolean) => void;
  allSimsLocked: boolean;
};

export const RunbookStage = ({
  runbookStatus,
  stageData,
  stageId,
  setIsTaskDrawerOpen,
  allSimsLocked,
}: StageModalProp) => {
  const { tasks: taskData, gates: gateData } = useRunbookStore();
  const { mutateAsync: deleteStage } = useDeleteStage();
  const { id } = useParams<{ id: string }>();
  const { refetch: refetchStageData } = useStages(Number(id));
  
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const handleCloseDrawer = () => {
    setIsDrawerOpen(false);
    setIsTaskDrawerOpen(false);
  };
  
  const hasBlockedTask =
  taskData?.some(
    (task) => task?.taskStatus?.statusName === "BLOCKED"
  ) ||
  gateData?.some(
    (gate) => gate?.gateStatus === "REJECTED"
  ) ||
  false;
 
  const [drawerContent, setDrawerContent] = useState<React.ReactNode>(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [countLength, setCountLength] = useState({
    taskDataLen: 0,
    gateDataLen: 0,
  });

  const handleOpenDrawer = (content: React.ReactNode) => {
    setDrawerContent(content);
    setIsDrawerOpen(true);
    setIsTaskDrawerOpen(true);
  };
  const handleDeleteConfirm = async () => {
    await deleteStage(stageId);
    refetchStageData();
    setIsDeleteModalOpen(false);
  };
  useEffect(() => {
    const lengthTaskData = (taskData || []).filter(
      (task: Tasks) => task.stageId === stageId,
    ).length;
    const lengthGateData = gateData.filter(
      (gate) => gate.stageId === stageId,
    ).length;
    setCountLength({
      taskDataLen: lengthTaskData,
      gateDataLen: lengthGateData,
    });
  }, [stageId, taskData, gateData]);

  const isDraft = runbookStatus === RUNBOOK_STATUS.DRAFT;
  const actions = isDraft
    ? [
        {
          label: "Add Step",
          icon: <AddIcon />,
          onClick: () =>
            handleOpenDrawer(
              <Box
                sx={{ display: "flex", flexDirection: "column", gap: 2, p: 0 }}
              >
                <RunbookAddTaskForm
                  onClose={handleCloseDrawer}
                  runbookStatus={runbookStatus}
                  stageId={stageId}
                  hasBlockedTask={hasBlockedTask}
                  IsEdit={false}
                />
              </Box>,
            ),
        },
        {
          label: "Add Gate",
          icon: (
            <CropSquareIcon
              sx={{ transform: "rotate(45deg)", fontSize: "10px" }}
            />
          ),
          onClick: () =>
            handleOpenDrawer(
              <Box
                sx={{ display: "flex", flexDirection: "column", gap: 2, p: 0 }}
              >
                <RunbookAddGateForm
                  hasBlockedTask={hasBlockedTask}
                  onClose={handleCloseDrawer}
                  stageId={stageId}
                  IsEdit={false}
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
          icon: (
            <DeleteOutlineIcon
              sx={{
                fontSize: 18,
                color: theme.palette.runbookStatuses.reject.main,
              }}
            />
          ),
          onClick: () => setIsDeleteModalOpen(true),
        },
      ]
    : [];

  return (
    <Box
      sx={{
        border: 0,
        p: { xs: 1, md: 2, lg: 2 },
        backgroundColor: "transparent",
      }}
    >
      <Accordion
        defaultExpanded
        elevation={0}
        sx={{
          backgroundColor: "transparent",
          border: "1px solid ",
          borderColor: theme.palette.secondary.contrastText,
          borderRadius: "8px !important",
          "&:before": { display: "none" },
          "&.Mui-expanded": { margin: "0 !important" },
        }}
      >
        {isEditing ? (
          <Box sx={{ p: 2, bgcolor: "action.hover" }}>
            <RunbookAddStage
              stageId={stageId}
              initialData={{
                title: stageData.title,
                description: stageData.description,
              }}
              IsEdit={true}
              IsmodelOpen={true}
              onClose={() => setIsEditing(false)}
            />
          </Box>
        ) : (
          <AccordionSummary
            expandIcon={<ExpandMoreIcon sx={{ fontSize: 20 }} />}
            sx={{
              backgroundColor: theme.palette.secondary.light,
              borderBottom: "1px solid ",
              borderColor: theme.palette.secondary.contrastText,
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
                sx={{ fontWeight: 700, fontSize: 16, color: "black" }}
              >
                {stageData.title}
              </Typography>
              <Typography
                variant="caption"
                sx={{ ml: 1, color: theme.palette.secondary.main }}
              >
                {countLength.taskDataLen + countLength.gateDataLen}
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
                      borderColor: theme.palette.secondary.contrastText,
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
                      border: "1px solid ",
                      borderColor: theme.palette.secondary.contrastText,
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

            {isDraft && (
              <Box
                sx={{ display: { xs: "inline", lg: "none" } }}
                onClick={(e) => e.stopPropagation()}
              >
                <MobileActionMenu
                  actions={actions.map(({ label, icon, onClick }) => ({
                    icon,
                    label,
                    onClick,
                  }))}
                />
              </Box>
            )}
          </AccordionSummary>
        )}

        <AccordionDetails sx={{ p: 0 }}>
          {(taskData || [])
            .filter((task: Tasks) => task.stageId === stageId)
            .map((task: Tasks, index: any) => (
              <RunbookTask
                key={index}
                index={index}
                task={task}
                hasBlockedTask={hasBlockedTask}
                isGate={false}
                taskstatus={task?.taskStatus?.statusName}
                simStatus={task?.simStatus}
                runbookStatus={runbookStatus}
                startIcon={
                  <ViewCompactIcon sx={{ fontSize: 15, marginRight: 2 }} />
                }
                isFeedback={task?.simFeedback}
                allSimsLocked={allSimsLocked}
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
                        hasBlockedTask={hasBlockedTask}
                        onClose={handleCloseDrawer}
                        runbookStatus={runbookStatus}
                        stageId={stageId}
                        IsEdit={true}
                        TaskDetails={task as Tasks}
                      />
                    </Box>,
                  )
                }
                onIconClick={() => getTaskDetailsById(task?.taskId)}
              />
            ))}
          {gateData
            .filter((gate) => gate.stageId === stageId)
            .map((gate, index) => (
              <RunbookTask
                key={index}
                index={countLength.taskDataLen + index}
                runbookStatus={runbookStatus}
                hasBlockedTask={hasBlockedTask}
                taskstatus={gate?.gateStatus}
                gate={gate}
                isGate={true}
                simStatus={gate?.simStatus}
                allSimsLocked={allSimsLocked}
                startIcon={
                  <CropSquareIcon
                    sx={{
                      transform: "rotate(45deg)",
                      fontSize: 6,
                      marginRight: 3,
                      color: "blue",
                      backgroundColor: theme.palette.primary.main,
                    }}
                  />
                }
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
                        IsEdit={true}
                        GateDetails={gate as Gates}
                        runbookStatus={runbookStatus}
                        hasBlockedTask={hasBlockedTask}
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
      >
        <Typography>
          Are you sure you want to delete the stage{" "}
          <strong>"{stageData.title}"</strong>?
          <Typography
            variant="body2"
            sx={{ mt: 1, color: theme.palette.secondary.main }}
          >
            This action will permanently delete all{" "}
            <strong>
              {
                (taskData || []).filter(
                  (task: Tasks) => task.stageId === stageId,
                ).length
              }{" "}
              steps
            </strong>{" "}
            within this stage. This cannot be undone.
          </Typography>
        </Typography>
      </CommonFormModal>
      <RunbookDrawer isOpen={isDrawerOpen} onClose={handleCloseDrawer}>
        {drawerContent}
      </RunbookDrawer>
    </Box>
  );
};
