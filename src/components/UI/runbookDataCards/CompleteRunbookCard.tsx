import { Box, ButtonBase, Typography } from "@mui/material";
import DataCardContainer from "../DataCardContainer";
import { RunbookButton } from "./RunbookButton";
import TrendingFlatIcon from "@mui/icons-material/TrendingFlat";
import MobileActionMenu from "./MobileActionMenu";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../../../routes/Routes";
import theme from "../../../theme/Theme";
// type CompleteRunbookCardProp = {
//   title: string,
//   desc: string,
//   createdBy: string,
// }
interface CompleteRunbookCardProps {
  item: any;
  isMyTaskView?: boolean; // Define the prop here
}
const CompleteRunbookCard = ({
  item,
  isMyTaskView,
}: CompleteRunbookCardProps) => {
  const { runbookId, runbookName, runbookDescription, createdAt } = item;
  const navigate = useNavigate();
  const handleClick = (): void => {
     if (isMyTaskView) {
    navigate(`/mytask/${runbookId}`);
  }
    // {
    //   isMyTaskView ? navigate(`/mytask/${runbookId}`) : "";
    // }
  };
  const actions = [
    {
      label: "Open runbook",
      icon: <TrendingFlatIcon />,
      onClick: () => {
        navigate(ROUTES.runbookDetails.replace(":id", String(runbookId)));
      },
    },
    // {
    //   label: "Post-run report",
    // },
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
              sx={{ gap: 1, width: "50%" }}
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
                  backgroundColor: theme.palette.runbookStatuses.active.bg,
                  border: 1,
                  borderColor: theme.palette.runbookStatuses.active.main,
                  color: theme.palette.runbookStatuses.active.main,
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
                Completed
              </Box>
            </Box>
            {/* <Box
            sx={{
              display: { xs: "none", sm: "none", md: "flex" },
              gap: 1,
              border: 0,
              height: 35,
            }}
          >
            <RunbookButton
              title="Open runbook"
              endicon={<TrendingFlatIcon />}
            />
            <RunbookButton title="Post-run report" />
          </Box> */}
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
                      onClick={() => action.onClick()}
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
                display: {xs:"-webkit-box",md:'block'},
                WebkitLineClamp: 1, // Forces text to stay on exactly 1 line
                WebkitBoxOrient: "vertical",
                overflow: "hidden", // Hides the text that overflows
                textOverflow: {xs:"ellipsis" ,md:'clip',lg:'clip'}, // Adds the "..." at the end
                width: "100%",
              }}
            >
              {runbookDescription}
            </Box>
            <Box>
              Completed:{" "}
              {new Date(createdAt).toLocaleDateString("en-In", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              })}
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
                backgroundColor: theme.palette.runbookStatuses.active.bg,
                border: 1,
                borderColor: theme.palette.runbookStatuses.active.main,
                color: theme.palette.runbookStatuses.active.main,
                fontSize: "12px",
                padding: 0.7,
                fontWeight: "bold",
                borderRadius: 10,
                height: 35,
                wordBreak: "normal",
              }}
            >
              Completed
            </Box>
          </Box>
        </Box>
      </ButtonBase>
    </DataCardContainer>
  );
};

export default CompleteRunbookCard;
