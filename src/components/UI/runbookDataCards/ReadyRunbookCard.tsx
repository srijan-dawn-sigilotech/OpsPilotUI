import { Box, Typography } from "@mui/material";
import DataCardContainer from "../DataCardContainer";
import { RunbookButton } from "./RunbookButton";
import TrendingFlatIcon from "@mui/icons-material/TrendingFlat";
import MobileActionMenu from "./MobileActionMenu";
import { ROUTES } from "../../../routes/Routes";
import { useNavigate } from "react-router-dom";
import theme from "../../../theme/Theme";

const ReadyRunbookCard = ({
  item,
  isMyTaskView,
}: {
  item: any;
  isMyTaskView: any;
}) => {
  const navigate = useNavigate();
  const { runbookId, runbookName, runbookDescription } = item;
  const actions = [
    {
      label: "Open runbook",
      icon: <TrendingFlatIcon />,
      onClick: () => {
        {
          isMyTaskView
            ? navigate(
                `${ROUTES.taskDetails.replace(":id", String(runbookId))}?simulate=true`,
              )
            : navigate(ROUTES.runbookDetails.replace(":id", String(runbookId)));
        }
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
                backgroundColor: isMyTaskView
                  ? theme.palette.runbookStatuses.simulate.bg
                  :  item.isSimulating?theme.palette.runbookStatuses.simulate.bg:theme.palette.runbookStatuses.ready.bg,
                border: 1,
                borderColor: isMyTaskView
                  ? theme.palette.runbookStatuses.simulate.main
                  :  item.isSimulating?theme.palette.runbookStatuses.simulate.main:theme.palette.runbookStatuses.ready.main,
                color: isMyTaskView
                  ? theme.palette.runbookStatuses.simulate.main
                  :  item.isSimulating?theme.palette.runbookStatuses.simulate.main:theme.palette.runbookStatuses.ready.main,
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
             {isMyTaskView ? "Simulating" : item.isSimulating?"Simulating":"Ready"}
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
            <MobileActionMenu
              actions={actions.map(({ label, onClick }) => ({
                label,
                onClick,
              }))}
            />
          </Box>
        </Box>

        <Box sx={{ color: "gray", marginBottom: 1 }}>
          <Box
            sx={{
              display: { xs: "-webkit-box", md: "block" },
              WebkitLineClamp: 1,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
              textOverflow: { xs: "ellipsis", md: "clip", lg: "clip" },
              width: "100%",
            }}
          >
            {runbookDescription}
          </Box>

          <Box sx={{ display: isMyTaskView ? "none" : "block" }}>
            Ready to run - awaiting trigger event
          </Box>
          <Box sx={{ display: isMyTaskView ? "block" : "none" }}>
            Simulate your task - awaiting trigger event
          </Box>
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
              backgroundColor: isMyTaskView
                ? theme.palette.runbookStatuses.simulate.bg
                : theme.palette.runbookStatuses.ready.bg,
              border: 1,
              borderColor: isMyTaskView
                ? theme.palette.runbookStatuses.simulate.main
                : theme.palette.runbookStatuses.ready.main,
              color: isMyTaskView
                ? theme.palette.runbookStatuses.simulate.main
                : theme.palette.runbookStatuses.ready.main,
              fontSize: "12px",
              padding: 0.7,
              fontWeight: "bold",
              borderRadius: 10,
              height: 35,
              wordBreak: "normal",
            }}
          >
            {isMyTaskView ? "Simulating" : item.isSimulating?"Simulating":"Ready"}
          </Box>
        </Box>
      </Box>
    </DataCardContainer>
  );
};

export default ReadyRunbookCard;
