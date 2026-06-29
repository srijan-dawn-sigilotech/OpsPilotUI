import { Box, ButtonBase, Typography } from "@mui/material";
import DataCardContainer from "../DataCardContainer";
import { RunbookButton } from "./RunbookButton";
import TrendingFlatIcon from "@mui/icons-material/TrendingFlat";
import MobileActionMenu from "./MobileActionMenu";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../../../routes/Routes";
import theme from "../../../theme/Theme";
import { useEffect, useState } from "react";
import { getTaskDetailsById } from "../../../services/task";

interface ActiveRunbookCardProps {
  item: any;
  isMyTaskView?: boolean;
}
const ActiveRunbookCard = ({ item, isMyTaskView }: ActiveRunbookCardProps) => {
  const [presentStatus, setPresentStatus] = useState({
    statusName: "",
    bgColor: "",
    textColor: "",
  }); 
  const getStatusDetails = (item: any, theme: any) => {
    if (item.executionPaused) {
      return {
        statusName: "PAUSED",
        ...theme.palette.runbookStatuses.simulate,
      };
    }
    switch (item.presentStatus) {
      case "OK":
        return {
          statusName: "RUNNING",
          ...theme.palette.runbookStatuses.active,
        };
      case "BLOCKED":
        return {
          statusName: "BLOCKED",
          ...theme.palette.runbookStatuses.blocked,
        };
      case "REJECTED":
        return {
          statusName: "REJECTED",
          ...theme.palette.runbookStatuses.reject,
        };
      default:
        return {
          statusName: "ACTIVE",
          ...theme.palette.runbookStatuses.active,
        };
    }
  };
  useEffect(() => {
    const status = getStatusDetails(item, theme);

    setPresentStatus({
      statusName: status.statusName,
      bgColor: status.bg,
      textColor: status.main,
    });
  }, [item]);
  //  const setPresentStatus =
  //     item.executionPaused
  //   ? 'Paused'
  //   : item.presentStatus === 'OK'
  //   ? 'Running'
  //   : item.presentStatus === 'BLOCKED'
  //   ? 'BLOCKED'
  //   : item.presentStatus === 'REJECTED'
  //   ? 'REJECTED'
  //   : 'Active';
  const { runbookId, runbookName, runbookDescription, createdAt } = item;
  const navigate = useNavigate();
  const handleClick = (): void => {
    {
      isMyTaskView ? navigate(`/mytask/${runbookId}`) : "";
    }
  };
  const actions = [
    {
      label: "View run",
      icon: <TrendingFlatIcon />,
      onClick: () => {
        navigate(ROUTES.runbookDetails.replace(":id", String(runbookId)));
      },
    },
  ];
  return (
    <DataCardContainer>
      <ButtonBase
        onClick={() => handleClick()}
        component="div"
        disableRipple
        sx={{ width: "100%", textAlign: "left", display: "block" }}
      >
        <Box sx={{ padding: 1 }}>
          <Box
            sx={{ display: "flex", justifyContent: "space-between", gap: 1 }}
          >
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
                  backgroundColor:  presentStatus.bgColor,
                  border: 1,
                  borderColor: presentStatus.textColor,
                  color:  presentStatus.textColor,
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
                {/* Running */} {presentStatus.statusName}
              </Box>
            </Box>
            {isMyTaskView ? (
              ""
            ) : (
              <>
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
              </>
            )}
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
            <Box>
              Started:{" "}
              {new Date(createdAt).toLocaleDateString("en-In", {
                day: "2-digit",
                month: "short",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              })}
            </Box>
          </Box>
          {/* <RunbookProgressBar /> */}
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
                backgroundColor:  presentStatus.bgColor,
                border: 1,
                borderColor: presentStatus.textColor,
                color:  presentStatus.textColor,
                fontSize: "12px",
                padding: 0.7,
                fontWeight: "bold",
                borderRadius: 10,
                height: 35,
                wordBreak: "normal",
              }}
            >
              {/* Running  */}
              {presentStatus.statusName}
            </Box>
          </Box>
        </Box>
      </ButtonBase>
    </DataCardContainer>
  );
};

export default ActiveRunbookCard;
