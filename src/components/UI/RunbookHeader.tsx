import { Box, Typography, Stack, Tooltip, Alert } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import RocketLaunchIcon from "@mui/icons-material/RocketLaunch";
import { FormButtonV2, FormInputDate } from "./InputFields";
import { RunbookStatus } from "./runbookDataCards/RunbookStatus";
import { updateRunbookStatus } from "../../services/runbook";
import { useNavigate } from "react-router-dom";
import KeyboardReturnIcon from "@mui/icons-material/KeyboardReturn";
import AutoFixNormalIcon from "@mui/icons-material/AutoFixNormal";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import CommonFormModal from "./CommonFormModal";
import { useForm } from "react-hook-form";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import dayjs from "dayjs";
import { useEffect, useState } from "react";
import { startSimulation, stopSimulation } from "../../services/simulation";
import StopCircleIcon from "@mui/icons-material/StopCircle";
import NotificationAppSnackbar from "./NotificationAppSnackbar";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import CancelIcon from "@mui/icons-material/Cancel";
import { useSimulationStore } from "../../store/simulateStore";
import { useRunbookStore } from "../../store/runbookStore";
import PauseIcon from "@mui/icons-material/Pause";
import MobileActionMenu from "./runbookDataCards/MobileActionMenu";
import { useExecutionStore } from "../../store/executionStore";

type RunbookHeaderProps = {
  runbookId: string | undefined;
  runbookData?: any;
  title: string;
  status: string;
  description?: string;
  isSimulation?: boolean;
  isSimulating?: boolean;
  isMyTaskView?: boolean;
  onBack: () => void;
  scheduleRunbook?: (payload: any) => void;
};

export const RunbookHeader = ({
  runbookId,
  runbookData,
  title,
  status,
  description,
  onBack,
  isMyTaskView,
  isSimulating,
}: RunbookHeaderProps) => {
  // const responsiveButtonSx = {
  //   textTransform: "none",
  //   borderColor: "#e0e0e0",
  //   color: "#1a1a1a",
  //   height: "fit-content",
  //   minWidth: { xs: "auto", lg: "auto" },
  //   px: { xs: 1, lg: 2 },
  //   "& .MuiButton-startIcon": { mr: { xs: 0, lg: 1 } },
  // };

  const { control, handleSubmit } = useForm({
    defaultValues: {
      scheduleDate: null, // Default to today
    },
  });
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [startSimulate, setStartSimulate] = useState(isSimulating);
  const [showConfirmStop, setShowConfirmStop] = useState(false);
  const [activeRunbook, setActiveRunbook] = useState(false);
  const { setIsStartSimulate, resetStartSimulate } = useSimulationStore();
  const {
    executionStart,
    executionStop,
    closeExecutionSnack,
    toggleRunbookPause,
    
  } = useExecutionStore();
  const scheduleRunbook = useRunbookStore((s) => s.scheduleRunbook);
  const {fetchRunbookDetails,fetchGates,fetchTasks} = useRunbookStore();
  const [isPaused, setIsPaused] = useState(runbookData?.executionPaused);
  const [snack, setSnack] = useState({
    open: false,
    message: "",
    isSuccess: false,
  });
  useEffect(() => {
  closeExecutionSnack();
}, []);
 

  const getActions = () => [
    {
      label: "Start Simulate",
      show: status === "READY" && !startSimulate && !isMyTaskView ,
      icon: <AutoFixNormalIcon sx={{ color: "#2E7D32" }} />,
      onClick: () => handleStartSimulate(Number(runbookId)),
      sx: {
        bgcolor: { xs: "transparent", lg: "#E8F5E9" },
        color: "#2E7D32",
        border: { xs: "none", lg: "1px solid #2E7D32" },
        fontWeight: "bold",
        "&:hover": { bgcolor: "#C8E6C9" },
      },
    },
    {
      label: "Stop Simulate",
      show: status === "READY" && startSimulate && !isMyTaskView,
      icon: <StopCircleIcon sx={{ color: "#C62828" }} />,
      onClick: () => handleStopSimulate(Number(runbookId)),
      sx: {
        bgcolor: { xs: "transparent", lg: "#FFEBEE" },
        color: "#C62828",
        border: { xs: "none", lg: "1px solid #C62828" },
        fontWeight: "bold",
        "&:hover": { bgcolor: "#FFCDD2" },
      },
    },
    {
      label: "Back to Draft",
      show: status === "READY" && !isMyTaskView,
      icon: <KeyboardReturnIcon />,
      onClick: () =>
        startSimulate ? setShowConfirmStop(true) : handleStatus("DRAFT"),
      sx: {
        bgcolor: "#fff",
        color: "#000",
        width: "auto",
        border: { xs: "none", lg: "1px solid #e0e0e0" },
        fontWeight: "bold",
        "&:hover": { bgcolor: "#f5f5f5" },
      },
    },
    {
      label: "Schedule",
      show: status === "READY" && !isMyTaskView,
      icon: <CalendarMonthIcon sx={{ color: "#EF6C00" }} />,
      onClick: () => setOpen(true),
      sx: {
        bgcolor: { xs: "transparent", lg: "#FFF3E0" },
        color: "#EF6C00",
        border: { xs: "none", lg: "1px solid #EF6C00" },
        fontWeight: "bold",
        "&:hover": { bgcolor: "#FFE0B2" },
      },
    },
    {
      label: "Run",
      show: (status === "READY" || status === "UPCOMING") && !isMyTaskView,
      icon: <PlayArrowIcon sx={{ color: "#1565C0" }} />,
      onClick: async () => {
        if (startSimulate) {
          setActiveRunbook(true);
        } else {
          await handleStatus("ACTIVE");
        }
      },
      sx: {
        bgcolor: { xs: "transparent", lg: "#E3F2FD" },
        color: "#1565C0",
        border: { xs: "transparent", lg: "01px solid #1565C0" },
        fontWeight: "bold",
        "&:hover": { bgcolor: "#BBDEFB" },
      },
    },
    {
      label: "Publish",
      show: status === "DRAFT",
      icon: <RocketLaunchIcon />,
      onClick: () => handleStatus("READY"),
      sx: {
        bgcolor: { xs: "transparent", lg: "#1976d2" },
        color: { xs: "#1976d2", lg: "#fff" },
        fontWeight: "bold",
        "&:hover": { bgcolor: { xs: "", lg: "#1565C0" } },
      },
    },
    {
      label: isPaused ? "Resume" : "Pause",
      show: status === "ACTIVE" && !isMyTaskView,
      icon: isPaused ? (
        <PlayArrowIcon sx={{ color: "#2E7D32" }} />
      ) : (
        <PauseIcon sx={{ color: "#1565C0" }} />
      ),
      onClick: () => handlePause(Number(runbookId), isPaused),
      //setIsPaused((prev) => !prev),
      sx: {
        bgcolor: { xs: "transparent", lg: isPaused ? "#E8F5E9" : "#E3F2FD" },
        color: isPaused ? "#2E7D32" : "#1565C0",
        fontWeight: "bold",
        "&:hover": {
          bgcolor: isPaused ? "#C8E6C9" : "#BBDEFB",
        },
      },
    },
    {
      label: "Abort",
      show: status === "ACTIVE" && !isMyTaskView,
      icon: <CancelIcon sx={{ color: "#C62828" }} />,
      onClick: () => handleExecutionStop(Number(runbookId)),
      sx: {
        bgcolor: { xs: "transparent", lg: "#FFEBEE" },
        border: { xs: "none", lg: "01px solid #C62828" },
        color: "#C62828",
        fontWeight: "bold",
        "&:hover": { bgcolor: "#FFCDD2" },
      },
    },
  ];
  const actions = getActions();

  const handleSnackClose = () => setSnack((prev) => ({ ...prev, open: false }));

  useEffect(() => {
    setIsStartSimulate(Boolean(isSimulating));
  }, [runbookId]);

  const onSchedule = async (data: any) => {
    const formattedDate = data.scheduleDate.format("YYYY-MM-DD");
    const payload = {
      runbookId: runbookId,
      startDate: formattedDate,
    };
    const success = await scheduleRunbook?.(payload);
    if (success) {
      setOpen(false);
      navigate(-1);
    }
  };

  const handlePause = async (runbookId: number, isPaused: boolean) => {
    if (!runbookId) return;
    try {
      await toggleRunbookPause(runbookId, isPaused);
      setIsPaused((prev:any) => !prev);
    } catch (error) {
      console.error(error);
    }
  };

  const handleStatus = async (status: any) => {
    if (!runbookId) return;
    try {
      const data = {
        status: status,
        runbookId: Number(runbookId),
      };
      await updateRunbookStatus(data);
      await stopSimulation(runbookId);
      if(status==="ACTIVE"){await executionStart(Number(runbookId));}
    } catch (error) {
      console.error("Failed to update status:", error);
    }
    navigate(-1);
  };

  const handleStartSimulate = async (runbookId: number | string) => {
    try {
      const res = await startSimulation(runbookId);
      await Promise.all([
        fetchRunbookDetails(Number(runbookId)),
        fetchTasks(),
        fetchGates()
      ]);
      setStartSimulate(true);
      setIsStartSimulate(true);
      setSnack({
        open: true,
        message: res?.data?.message || "Simulation started successfully!",
        isSuccess: true,
      });
    } catch (error: any) {
      console.error(error);
      const errorMessage =
        error?.response?.data?.message || // ✅ backend message
        error?.message || // fallback
        "Failed to start simulation";

      setSnack({
        open: true,
        message: errorMessage,
        isSuccess: false,
      });
    }
    //navigate(-1)
  };
  const handleExecutionStop = async (runbookId: number | string) => {
    try {
      await executionStop(Number(runbookId));
      navigate(-1);
    } catch (error) {
      console.error(error);
    }
  };

  const handleStopSimulate = async (runbookId: number | string) => {
    await stopSimulation(runbookId);
     await Promise.all([
        fetchRunbookDetails(Number(runbookId)),
        fetchTasks(),
        fetchGates()
      ]);
    setStartSimulate(false);
    resetStartSimulate();
    setSnack({
      open: true,
      message: "Simulation stopped successfully!",
      isSuccess: true,
    });
    //navigate(-1)
  };
  return (
    <Box
      sx={{
        width: "100%",
        px: 5,
        py: 2,
        bgcolor: "transparent",
        borderBottom: "0px solid #e0e0e0",
      }}
    >
      {isPaused && isMyTaskView? (
        <Alert severity="warning" sx={{ mb: 2,border:1 }}>
          Runbook is currently paused
        </Alert>
      ):null}

      <FormButtonV2
        onClick={onBack}
        label="Back to overview"
        startIcon={<ArrowBackIcon fontSize="small" />}
        sx={{
          color: "text.secondary",
          mb: 1,
          p: 1,
          minWidth: 0,
          fontSize: "0.75rem",
        }}
      />

      {/* Main Container for Side-by-Side layout */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
        }}
      >
        {/* LEFT BOX: Title, Version, Progress, Issues */}
        <Box sx={{ width: "50%" }}>
          <Stack
            direction={{ xs: "column", md: "row" }}
            alignItems={{ xs: "flex-start", md: "center" }}
            spacing={{ xs: 0.5, md: 1.5 }}
            sx={{ mb: 1.5, width: "50%" }}
          >
            <Typography
              variant="h5"
              sx={{
                fontWeight: 700,
                color: "#1a1a1a",
                fontSize: { xs: "1.1rem", md: "1.5rem" },
              }}
            >
              {title}
            </Typography>

            <RunbookStatus status={status} />
          </Stack>

          <Stack direction="row" spacing={3} alignItems="center">
            {/* <RunbookProgressBar /> */}
            <Box>{description}</Box>
          </Stack>
        </Box>

        <Box sx={{ display: "flex", gap: 1, border: 0 }}>
          <Box sx={{ display: { xs: "flex", sm: "flex", lg: "none" } }}>
            <Box>
              {isMyTaskView ? null : (
                <MobileActionMenu
                  actions={actions
                    .filter((action) => action.show)
                    .map((action) => ({
                      label: action.label,
                      onClick: action.onClick,
                      icon: action.icon,
                      sx: action.sx,
                    }))}
                />
              )}
            </Box>
          </Box>
          <Box sx={{ display: { xs: "none", lg: "flex" } }}>
            <Box sx={{ display: "flex", gap: 1 }}>
              {actions
                .filter((action) => action.show)
                .map((action) => (
                  <Tooltip key={action.label} title={action.label}>
                    <FormButtonV2
                      variant="outlined"
                      startIcon={action.icon}
                      onClick={action.onClick}
                      label={action.label}
                      sx={action.sx}
                    />
                  </Tooltip>
                ))}
            </Box>
          </Box>
          

          {/* {isSimulation?"": (<>
          {status === "READY" && 
          <>
            {!startSimulate?
              (<>
              {<Tooltip title="Start Simulate" placement="bottom">
                <FormButtonV2
                  variant="outlined"
                  startIcon={<AutoFixNormalIcon sx={{ color: "green" }}/>}
                  onClick={() => handleStartSimulate(Number(runbookId))}
                  sx={{
                    ...responsiveButtonSx,
                    bgcolor: "#52c24763",
                    color: "green",
                    border: "1px solid #e0e0e0",
                    boxShadow: "0px 1px 1px 0px #c5c8dd57",
                    fontWeight: "bold",
                    "&:hover": {
                      bgcolor: "#52c247a3",
                      BorderColor:"#c5c8dd61",
                      //bgcolor:"white",
                      //boxShadow: "2px 2px 2px 2px #c5c8ddab",
                      transition: "box-shadow 0.3s ease-in-out, background-color 0.3s ease", 
                    },
                  }}
                  label={<Box component="span" sx={{ display: { xs: "none", lg: "inline" } }}>Start Simulate</Box>}
                />
              </Tooltip>}
              </>):
              (<>
              {
              <Tooltip title="Stop Simulate" placement="bottom">
                <FormButtonV2
                  variant="outlined"
                  startIcon={<StopCircleIcon sx={{ color: "#8b1c09f5" }}/>}
                  onClick={() => handleStopSimulate(Number(runbookId))}
                  sx={{
                    ...responsiveButtonSx,
                    bgcolor: "#d22c0f7d",
                    color: "#8b1c09f5",
                    border: "1px solid #8b1c09f5",
                    boxShadow: "0px 1px 1px 0px #c5c8dd57",
                    fontWeight: "bold",
                    "&:hover": {
                      bgcolor: "#c1260ba1",
                      BorderColor:"#c5c8dd61",
                      //bgcolor:"white",
                      //boxShadow: "2px 2px 2px 2px #c5c8ddab",
                      transition: "box-shadow 0.3s ease-in-out, background-color 0.3s ease", 
                    },
                  }}
                  label={<Box component="span" sx={{ display: { xs: "none", lg: "inline" } }}>Stop Simulate</Box>}
                />
              </Tooltip>}
              </>)}

              {<Tooltip title="Back to Draft" placement="bottom">
                <FormButtonV2
                  variant="outlined"
                  startIcon={<KeyboardReturnIcon />}
                  onClick={() => startSimulate?setShowConfirmStop(true):handleStatus("DRAFT")} // Move back to DRAFT
                  sx={{
                    ...responsiveButtonSx,
                     bgcolor: "white",
                    color: "black",
                    border: "1px solid #e0e0e0",
                    boxShadow: "0px 1px 1px 0px #c5c8dd57",
                    fontWeight: "bold",
                    
                    "&:hover": {
                      //bgcolor: "#c5c8ddab",
                      bgcolor:"#c5c8dd57",
                      //boxShadow: "2px 2px 2px 2px #c5c8ddab",
                      transition: "box-shadow 0.3s ease-in-out, background-color 0.3s ease", 
                    },
                  }}
                  label={<Box component="span" sx={{ display: { xs: "none", lg: "inline" } }}>Back to Draft</Box>}
                />
              </Tooltip>
              }
              {
                <Tooltip title="Schedule" placement="bottom">
                  <FormButtonV2
                    variant="outlined"
                    startIcon={<CalendarMonthIcon sx={{color:"#af7808fc"}} />} // Updated icon here
                    onClick={() => setOpen(true)}
                    sx={{
                      ...responsiveButtonSx,
                      bgcolor: "#f4a50642",
                      color: "#af7808fc",
                      height:"auto",
                      //boxShadow: "0px 1px 1px 0px #c5c8dd57",
                      fontWeight: "bold",
                      "&:hover": {
                        bgcolor: "#f4a50694",
                        //boxShadow: "2px 2px 2px 2px #c5c8dd57",
                        transition: "box-shadow 0.3s ease-in-out, background-color 0.3s ease",
                      },
                    }}
                    label={<Box component="span" sx={{ display: { xs: "none", lg: "inline" } }}>Schedule</Box>}
                  />
                </Tooltip>
              }
            </>}
              {(status === "READY" || status === "UPCOMING") && 
                (<Tooltip title="Run" placement="bottom">
                <FormButtonV2
                  variant="outlined"
                  startIcon={<PlayArrowIcon />}
                  onClick={() => {startSimulate?setActiveRunbook(true):handleStatus("ACTIVE")}} // Move back to DRAFT
                  sx={{
                    ...responsiveButtonSx,
                     bgcolor: "#91cede2b",
                    color: "#0a85a4f5",
                    border:"1px solid #09657ba8",
                    //boxShadow: "0px 1px 1px 0px #c5c8dd57",
                    BorderColor:"#09657ba8 !important",
                    fontWeight: "bold",
                    "&:hover": {
                      //bgcolor: "#c5c8ddab",
                      bgcolor:"#91cedea8",
                      //boxShadow: "2px 2px 2px 2px #c5c8ddab",
                      color:"#0a85a4f5",
                     
                      transition: "box-shadow 0.3s ease-in-out, background-color 0.3s ease", 
                    },
                  }}
                  label={<Box component="span" sx={{ display: { xs: "none", lg: "inline" } }}>Run</Box>}
                />
              </Tooltip>)
              }
         

           
            {status === "DRAFT" && (
              <Tooltip title="Publish" placement="bottom">
                <FormButtonV2
                  variant="contained"
                  startIcon={<RocketLaunchIcon />}
                  onClick={() => handleStatus("READY")} // Move to READY
                  sx={{
                    ...responsiveButtonSx,
                    bgcolor: "#007bff",
                    color: "white",
                    boxShadow: "none",
                    "&:hover": { bgcolor: "#0069d9" },
                  }}
                  label={<Box component="span" sx={{ display: { xs: "none", lg: "inline" } }}>Publish</Box>}
                />
              </Tooltip>
            )}
             </>)
          }
          {
            status === "ACTIVE" && !isMyTaskView &&
            <>
                <Tooltip title={isPaused ? "Resume Run" : "Pause Run"} placement="bottom">
                  <FormButtonV2
                    variant="outlined"
                    startIcon={
                      isPaused ? (
                        <PlayArrowIcon sx={{ color: "#2E7D32" }} /> // Resume icon
                      ) : (
                        <PauseIcon sx={{ color: "#1565C0" }} /> // Pause icon
                      )
                    }
                    onClick={() => setIsPaused((prev) => !prev)}
                    sx={{
                      ...responsiveButtonSx,
                      bgcolor: isPaused ? "#E8F5E9" : "#E3F2FD",
                      color: isPaused ? "#2E7D32" : "#1565C0",
                      height: "auto",
                      fontWeight: "bold",
                      "&:hover": {
                        bgcolor: isPaused ? "#C8E6C9" : "#BBDEFB",
                        transition: "all 0.3s ease",
                      },
                    }}
                    label={
                      <Box component="span" sx={{ display: { xs: "none", lg: "inline" } }}>
                        {isPaused ? "Resume" : "Pause"}
                      </Box>
                    }
                  />
                </Tooltip>
              
              <Tooltip title="Abort Run" placement="bottom">
                <FormButtonV2
                  variant="outlined"
                  startIcon={<CancelIcon sx={{ color: "#C62828" }} />}
                  onClick={() => {}}
                  sx={{
                    ...responsiveButtonSx,
                    bgcolor: "#FFEBEE",
                    color: "#C62828",
                    height: "auto",
                    fontWeight: "bold",
                    "&:hover": {
                      bgcolor: "#FFCDD2",
                      transition: "all 0.3s ease",
                    },
                  }}
                  label={
                    <Box component="span" sx={{ display: { xs: "none", lg: "inline" } }}>
                      Abort
                    </Box>
                  }
                />
              </Tooltip>
            </>
          } */}

          <CommonFormModal
            open={open}
            title="Schedule Runbook"
            onClose={() => setOpen(false)}
            okText="Confirm Schedule"
            width={{ xs: "95vw", md: "25vw" }}
            onSubmit={handleSubmit(onSchedule)}
          >
            <Box sx={{ py: 1 }}>
              <FormInputDate
                control={control}
                name="scheduleDate"
                label="Runbook Date"
                required
                shouldDisableDate={(date: any) =>
                  dayjs(date).isBefore(dayjs(), "day") ||
                  dayjs(date).isSame(dayjs(), "day")
                }
              />
            </Box>
          </CommonFormModal>

          <CommonFormModal
            open={showConfirmStop}
            title="Back to Draft"
            onClose={() => setShowConfirmStop(false)}
            onSubmit={() => handleStatus("DRAFT")}
            width={450}
            okText="Yes"

            // Optional: you can add a red color style to the button in the CommonFormModal logic
          >
            <Typography>Do you want to stop the Simulation?</Typography>
          </CommonFormModal>

          <CommonFormModal
            open={activeRunbook}
            title="Stop simulation"
            onClose={() => setActiveRunbook(false)}
            onSubmit={() => {
              handleStatus("ACTIVE");
              handleStopSimulate(Number(runbookId));
            }}
            width={450}
            okText="Yes"
            cancelText="No"
            // Optional: you can add a red color style to the button in the CommonFormModal logic
          >
            <Typography>
              A simulation is currently in progress. <br></br>
              Do you want to <b>stop</b> it?
            </Typography>
          </CommonFormModal>
        </Box>
      </Box>
      <NotificationAppSnackbar
        openSnackbar={snack.open}
        onClose={handleSnackClose}
        messageSnackBar={snack.message}
        backgroundcolor={snack.isSuccess ? "#2e7d32" : "#d32f2f"}
        icon={snack.isSuccess ? CheckCircleOutlineIcon : CancelIcon}
      />
      {/* <NotificationAppSnackbar
        openSnackbar={snack.open || executionSnack.open}
        onClose={handleSnackClose || closeExecutionSnack}
        messageSnackBar={snack.message || executionSnack.message}
        backgroundcolor={
          snack.isSuccess || executionSnack.isSuccess ? "#2e7d32" : "#d32f2f"
        }
        icon={
          snack.isSuccess || executionSnack.isSuccess
            ? CheckCircleOutlineIcon
            : CancelIcon
        }
      /> */}
      {/* <NotificationAppSnackbar
        openSnackbar={executionSnack.open}
        onClose={closeExecutionSnack}
        messageSnackBar={executionSnack.message}
        backgroundcolor={ executionSnack.isSuccess ? "#2e7d32" : "#d32f2f"}
        icon={ executionSnack.isSuccess ? CheckCircleOutlineIcon : CancelIcon}
      /> */}
    </Box>
  );
};
