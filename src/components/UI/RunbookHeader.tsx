import { Box, Typography , Stack, Tooltip } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import RocketLaunchIcon from "@mui/icons-material/RocketLaunch";
import { FormButtonV2, FormInputDate } from "./InputFields";
import { RunbookStatus } from "./runbookDataCards/RunbookStatus";
import { updateRunbookStatus } from "../../services/runbook";
import { useNavigate } from "react-router-dom";
import KeyboardReturnIcon from '@mui/icons-material/KeyboardReturn';
import AutoFixNormalIcon from '@mui/icons-material/AutoFixNormal';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import CommonFormModal from "./CommonFormModal";
import { useForm } from "react-hook-form";
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import dayjs from "dayjs";
import { useEffect, useState } from "react";
import { startSimulation, stopSimulation } from "../../services/simulation";
import { BorderColor } from "@mui/icons-material";
import StopCircleIcon from '@mui/icons-material/StopCircle';
import NotificationAppSnackbar from "./NotificationAppSnackbar";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import CancelIcon from "@mui/icons-material/Cancel";
import { useSimulationStore } from "../../store/simulateStore";
import { useRunbookStore } from "../../store/runbookStore";

type RunbookHeaderProps = {
  runbookId: string | undefined,
  title: string;
  status: string;
  description?:string;
  isSimulation?:boolean,
  isSimulating?:boolean,
  onBack: () => void;
  scheduleRunbook?:(payload:any) => void;
};

export const RunbookHeader = ({
  runbookId,
  title,
  status,
  description,
  onBack,
  // scheduleRunbook,
  isSimulation,
  isSimulating
}: RunbookHeaderProps) => {
  const responsiveButtonSx = {
    textTransform: "none",
    borderColor: "#e0e0e0",
    color: "#1a1a1a",
    height: "fit-content",
    minWidth: { xs: "auto", lg: "auto" },
    px: { xs: 1, lg: 2 },
    "& .MuiButton-startIcon": { mr: { xs: 0, lg: 1 } },
  };

  const { control, handleSubmit } = useForm({
  defaultValues: {
    scheduleDate: dayjs(), // Default to today
  }
});

   const navigate = useNavigate();
   const [open, setOpen] = useState(false);
   const [startSimulate,setStartSimulate] = useState(isSimulating)
   const [showConfirmStop,setShowConfirmStop] = useState(false)
   const [activeRunbook, setActiveRunbook] = useState(false)
   const { setIsStartSimulate,resetStartSimulate } = useSimulationStore();
    const scheduleRunbook = useRunbookStore((s) => s.scheduleRunbook);
   const [snack, setSnack] = useState({
    open: false,
    message: "",
    isSuccess: false,
  });
  const handleSnackClose = () => setSnack((prev) => ({ ...prev, open: false }));

  useEffect(()=>{
    setIsStartSimulate(Boolean(isSimulating))
  },[runbookId])

    const onSchedule = async(data: any) => {
       const formattedDate = data.scheduleDate.format("YYYY-MM-DD")
        const payload = {
          runbookId: runbookId,
          startDate: formattedDate,
        };
        const success=await scheduleRunbook?.(payload);
        console.log(success);
        if(success){setOpen(false);navigate(-1)}
        
  };

   const handleStatus = async (status:any) => {
    if (!runbookId ) return;
    try {

      const data = {
        status: status,
        runbookId: Number(runbookId),
      }
      await updateRunbookStatus(data);
      await stopSimulation(runbookId);

    } catch (error) {
      console.error("Failed to update status:", error);
    } 
    navigate(-1)
  };

  const handleStartSimulate = async (runbookId: number | string) => {
    try {
    const res = await startSimulation(runbookId);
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
      error?.message ||                 // fallback
      "Failed to start simulation";

    setSnack({
      open: true,
      message: errorMessage,
      isSuccess: false,
    });
  }
  //navigate(-1)
};

const handleStopSimulate = async (runbookId: number | string) => {
  await stopSimulation(runbookId);
  setStartSimulate(false);
  resetStartSimulate()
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
      {/* 1. Back Navigation (Optional: keep outside or move inside left box) */}
      {/* <Button
        onClick={onBack}
        startIcon={<ArrowBackIcon fontSize="small" />}
        sx={{ textTransform: 'none', color: 'text.secondary', mb: 1, p: 0, minWidth: 0, fontSize: '0.75rem' }}
      >
        Back to overview
      </Button> */}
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
            {/* <Typography sx={{ color: "text.disabled", fontSize: "0.85rem" }}>
              {version}
            </Typography> */}
            {/* <Chip
              label={status}
              size="small"
              sx={{
                bgcolor: "#e0e0e0 ",
                color: "text.secondary",
                fontWeight: 600,
                borderRadius: "4px",
              }}
            /> */}
            <RunbookStatus status={status} />
          
          </Stack>

          <Stack direction="row" spacing={3} alignItems="center">
            {/* <RunbookProgressBar /> */}
              <Box>{description}</Box>
            {/* <Box sx={{ 
              display: 'flex', alignItems: 'center', gap: 0.5, bgcolor: '#fffbe6', 
              border: '1px solid #ffe58f', px: 1, py: 0.2, borderRadius: 1, cursor: 'pointer' 
            }}>
              <WarningAmberIcon sx={{ color: '#faad14', fontSize: '14px' }} />
              <Typography sx={{ color: '#faad14', fontSize: '0.75rem', fontWeight: 700 }}>
                {issueCount} Issues
              </Typography>
              <KeyboardArrowDownIcon sx={{ color: '#faad14', fontSize: '14px' }} />
            </Box> */}
          </Stack>
        </Box>

        {/* RIGHT BOX: Buttons */}
        {/* <Box sx={{ display: 'flex',flexDirection: { xs: 'row', md: 'row' }, justifyContent: "space-between", gap: 1    }}>
          <Button variant="outlined" startIcon={<PsychologyIcon sx={{ color: '#7c4dff' }} />} sx={{ ...responsiveButtonSx, bgcolor: '#f9f8ff' }}>
            <Box component="span" sx={{ display: { xs: 'none', lg: 'inline' } }}>AI Suggestions</Box>
          </Button>
          

          <Button variant="outlined" startIcon={<PlayArrowOutlinedIcon />} sx={responsiveButtonSx}>
            <Box component="span" sx={{ display: { xs: 'none', lg: 'inline' } }}>Simulate</Box>
          </Button>

          <Button 
            variant="contained" 
            startIcon={<RocketLaunchIcon />} 
            
            sx={{ ...responsiveButtonSx, bgcolor: '#007bff', color: 'white', boxShadow: 'none', '&:hover': { bgcolor: '#0069d9' } }}
          >
            <Box component="span" sx={{ display: { xs: 'none', lg: 'inline' } }}>Publish</Box>
          </Button>
        </Box> */}

        <Box sx={{ display: "flex", gap: 1 }}>
          {/* AI Suggestions Button */}
           {/* <Tooltip title="AI Suggestions" placement="bottom"> 
            <FormButtonV2
              variant="outlined"
              startIcon={<PsychologyIcon sx={{ color: "#7c4dff" }} />}
              sx={{ ...responsiveButtonSx, bgcolor: "#f9f8ff" }}
              label={
                <Box
                  component="span"
                  sx={{ display: { xs: "none", lg: "inline" } }}
                >
                  AI Suggestions
                </Box>
              }
            />
          </Tooltip> */}

          {/* Simulate Button */}
          {/* <Tooltip title="Simulate" placement="bottom">
            <FormButtonV2
              variant="outlined"
              startIcon={<PlayArrowOutlinedIcon />}
              sx={responsiveButtonSx}
              label={
                <Box
                  component="span"
                  sx={{ display: { xs: "none", lg: "inline" } }}
                >
                  Simulate
                </Box>
              }
            />
          </Tooltip> */}

          {/* Publish/Back to Draft Button */}
          {isSimulation?"": (<>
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
         

            {/* 2. PUBLISH BUTTON: Visible when DRAFT */}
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

             <CommonFormModal
                open={open}
                title="Schedule Runbook"
                onClose={() => setOpen(false)}
                okText="Confirm Schedule"
                // Triggers the form's onSubmit
                onSubmit={ handleSubmit(onSchedule)}
              >
              
                  <Box sx={{ py: 1 }}>
                    <FormInputDate
                      control={control}
                      name="scheduleDate"
                      label="Runbook Date"
                      required
                      shouldDisableDate={(date:any) =>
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
                  onSubmit={()=>handleStatus("DRAFT")}
                  width={450}
                  okText="Yes"
                
                  // Optional: you can add a red color style to the button in the CommonFormModal logic
                >
                  <Typography>
                    Do you want to stop the Simulation?
                  </Typography>
                </CommonFormModal>
              
               <CommonFormModal
                  open={activeRunbook}
                  title="Stop simulation"
                  onClose={() => setActiveRunbook(false)}
                  onSubmit={()=>{handleStatus("ACTIVE");handleStopSimulate(Number(runbookId))}}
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
    </Box>
  );
};
