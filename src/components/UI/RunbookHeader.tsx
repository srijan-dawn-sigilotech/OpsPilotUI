import { Box, Typography , Stack, Tooltip } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import RocketLaunchIcon from "@mui/icons-material/RocketLaunch";
import { FormButtonV2 } from "./InputFields";
import { RunbookStatus } from "./runbookDataCards/RunbookStatus";
import { updateRunbookStatus } from "../../services/runbook";
import { useNavigate } from "react-router-dom";

type RunbookHeaderProps = {
  runbookId: string | undefined,
  title: string;
  status: string;
  description:string;
  onBack: () => void;

};

export const RunbookHeader = ({
  runbookId,
  title,
  status,
  description,
  onBack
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
   const navigate = useNavigate();
   const handleStatus = async (status:any) => {
    if (!runbookId ) return;
    try {
      const data = {
        status: status,
        runbookId: Number(runbookId),
      }
      await updateRunbookStatus(data);
    } catch (error) {
      console.error("Failed to update status:", error);
    } 
    navigate(-1)
  };
  

  return (
    <Box
      sx={{
        width: "100%",
        p: 2,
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
          p: 0,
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

          {/* Publish Button */}
         {status === "DRAFT" ? (
              <Tooltip title="Publish" placement="bottom">
                <FormButtonV2
                  variant="contained"
                  startIcon={<RocketLaunchIcon />}
                  onClick={() => handleStatus("READY")} // Passing "READY" enum
                  sx={{
                    ...responsiveButtonSx,
                    bgcolor: "#007bff",
                    color: "white",
                    boxShadow: "none",
                    "&:hover": { bgcolor: "#0069d9" },
                  }}
                  label={
                    <Box component="span" sx={{ display: { xs: "none", lg: "inline" } }}>
                      Publish
                    </Box>
                  }
                />
              </Tooltip>
            ) : (
              <Tooltip title="Back to Draft" placement="bottom">
                <FormButtonV2
                  variant="outlined"
                  startIcon={<RocketLaunchIcon />}
                  onClick={() => handleStatus("DRAFT")} // Passing "DRAFT" enum
                  sx={{
                    ...responsiveButtonSx,
                    bgcolor: "transparent",
                    color: "black",
                    border: "1px solid grey",
                    "&:hover": {
                      bgcolor: "#c5c8ddab",
                      boxShadow: "0 0 0 1px #c5c8ddab",
                    },
                  }}
                  label={
                    <Box component="span" sx={{ display: { xs: "none", lg: "inline" } }}>
                      Back to Draft
                    </Box>
                  }
                />
              </Tooltip>
            )}

        </Box>
      </Box>
    </Box>
  );
};
