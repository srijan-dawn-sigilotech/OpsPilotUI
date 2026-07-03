import { Box, ButtonBase, Typography } from "@mui/material";
import DataCardContainer from "../DataCardContainer";
import { RunbookButton } from "./RunbookButton";
import TrendingFlatIcon from "@mui/icons-material/TrendingFlat";
import MobileActionMenu from "./MobileActionMenu";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../../../routes/Routes";
import theme from "../../../theme/Theme";
import { useMemo } from "react";

interface CompleteRunbookCardProps {
  item: any;
  isMyTaskView?: boolean;
  templateIds: any[];
}
const CompleteRunbookCard = ({
  item,
  isMyTaskView,
  templateIds,
}: CompleteRunbookCardProps) => {
  const { runbookId, runbookName, runbookDescription, createdAt } = item;
  const navigate = useNavigate();
  const handleClick = (): void => {
    if (isMyTaskView) {
      navigate(`/mytask/${runbookId}`);
    }
  };
  const isRunbookTemplate = useMemo(() => {
    return templateIds?.some(
      (template) => template.runbookId === item.runbookId,
    );
  }, [templateIds, item.runbookId]);
  const actions = [
    {
      label: "Open runbook",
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
                  backgroundColor: theme.palette.runbookStatuses.completed.bg,
                  border: 1,
                  borderColor: theme.palette.runbookStatuses.completed.main,
                  color: theme.palette.runbookStatuses.completed.main,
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
                {/* {isRunbookTemplate && (
                    <Box
                      sx={{
                        px: 1.5,
                        py: 0.5,
                        borderRadius: 10,
                        border: "1px solid",
                         height: "70%",
                        borderColor: theme.palette.secondary.dark,
                        bgcolor: theme.palette.secondary.light,
                        color: theme.palette.secondary.dark,
                        fontSize: "12px",
                        fontWeight: 500,
                        display: "flex",
                        alignItems: "center",
                        whiteSpace: "nowrap",
                      }}
                    >
                      Used as Template
                    </Box>
                  )} */}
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
