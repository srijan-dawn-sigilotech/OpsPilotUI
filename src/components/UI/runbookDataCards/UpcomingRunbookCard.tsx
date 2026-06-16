import { Box, Typography } from "@mui/material";
import DataCardContainer from "../DataCardContainer";
import { RunbookButton } from "./RunbookButton";
import TrendingFlatIcon from "@mui/icons-material/TrendingFlat";
import MobileActionMenu from "./MobileActionMenu";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../../../routes/Routes";
import dayjs from "dayjs";
import theme from "../../../theme/Theme";

// type UpcomingRunbookCardProp = {
//   title: string,
//   desc: string,
//   createdBy: string,
// }
const UpcomingRunbookCard = ({ item }: { item: any }) => {
  const { runbookName, runbookDescription, startDate } = item;
  const navigate = useNavigate();
  const { runbookId } = item;

  const actions = [
    {
      label: "View",
      icon: <TrendingFlatIcon />,
      onClick: () => {
        navigate(ROUTES.runbookDetails.replace(":id", String(runbookId)));
      },
    },
  ];

  return (
    <DataCardContainer>
      <Box sx={{ padding: 1 }}>
        <Box sx={{ display: "flex", justifyContent: "space-between", gap: 1 }}>
          <Box
            className="sm:block md:flex lg:flex sm:w-1/3 "
            sx={{ gap: 1, width: "60%" }}
          >
            <Typography
              sx={{
                wordBreak: "break-word",
                fontSize: "18px",
                fontWeight: "bold",
              }}
            >
              {runbookName}
            </Typography>
            <Box
              sx={{
                display: { xs: "none", sm: "none", md: "flex" },
                backgroundColor: theme.palette.runbookStatuses.upcoming.bg,
                borderColor: theme.palette.runbookStatuses.upcoming.main,
                color: theme.palette.runbookStatuses.upcoming.main,
                border: 1,
                fontSize: "12px",
                padding: 0.7,
                fontWeight: "bold",
                borderRadius: 10,
                height: "70%",
                justifyContent: "center",
                alignItems: "center",
                wordBreak: "normal",
              }}
            >
              Scheduled
            </Box>
          </Box>
          <Box
            sx={{
              display: { xs: "none", sm: "none", md: "flex" },
              gap: 1,
              border: 0,
              height: 35,
            }}
          >
            {actions.map((action, index) => (
              <RunbookButton
                key={index}
                title={action.label}
                endicon={action.icon}
                onClick={action.onClick}
              />
            ))}
          </Box>
          <Box sx={{ display: { xs: "flex", sm: "flex", md: "none" } }}>
            {/* <MoreHorizOutlinedIcon sx={{backgroundColor:"grey.300", color:"grey.600",borderRadius:50}}/> */}

            <MobileActionMenu actions={actions} />
          </Box>
        </Box>

        <Box sx={{ color: "gray", marginBottom: 1 }}>
          <Box
            sx={{
              display: { xs: "-webkit-box", md: "block" },
              WebkitLineClamp: 1, // Forces text to stay on exactly 1 line
              WebkitBoxOrient: "vertical",
              overflow: "hidden", // Hides the text that overflows
              textOverflow: { xs: "ellipsis", md: "clip", lg: "clip" }, // Adds the "..." at the end
              width: "100%",
            }}
          >
            {runbookDescription}
          </Box>
          <Box>
            Upcoming Start Date: {dayjs(startDate).format("MM-DD-YYYY")}
          </Box>
          {/* <Box>Manual Start</Box> */}
        </Box>
        <Box
          sx={{
            display: { xs: "flex", sm: "flex", md: "none" },
            alignItems: "center",
          }}
        >
          <Box>Status: &nbsp;</Box>
          <Box
            sx={{
              display: "flex",
              border: 1,
              backgroundColor: theme.palette.runbookStatuses.upcoming.bg,
              borderColor: theme.palette.runbookStatuses.upcoming.main,
              color: theme.palette.runbookStatuses.upcoming.main,
              fontSize: "12px",
              padding: 0.7,
              fontWeight: "bold",
              borderRadius: 10,
              height: 35,
              wordBreak: "normal",
            }}
          >
            Scheduled
          </Box>
        </Box>
      </Box>
    </DataCardContainer>
  );
};

export default UpcomingRunbookCard;
