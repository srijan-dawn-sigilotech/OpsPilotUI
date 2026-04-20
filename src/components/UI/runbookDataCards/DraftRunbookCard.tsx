import { Box, Typography } from "@mui/material";
import DataCardContainer from "../DataCardContainer";
import { RunbookButton } from "./RunbookButton";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import MobileActionMenu from "./MobileActionMenu";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../../../routes/Routes";
import CreateRunbook from "../../../pages/myRunbook/CreateRunbookForm";

const DraftRunbookCard = ({ item }: { item: any }) => {
  //console.log("Rendering DraftRunbookCard with item:", item);
  const { runbookId, runbookName, runbookDescription, createdAt, modifiedAt } =
    item;
  const navigate = useNavigate();
  

  const actions = [
    {
      label: "Edit Runbook",
      onClick: () => {
        navigate(ROUTES.runbookDetails.replace(":id", runbookId));
      },
    },

    // {
    //   label: "Publish",
    //   icon: <CheckCircleOutlineIcon />,
    //   onClick: () => {
    //     console.log("Mark as Ready clicked");
    //   },
    // },
  ];

  return (
    <DataCardContainer >
      <Box sx={{ padding: 1 }} >
        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
          <Box
            className="sm:block md:flex lg:flex sm:w-1/3"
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
                backgroundColor: "grey.300",
                border: 1,
                borderColor: "grey.400",
                color: "grey.800",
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
              Draft
            </Box>
          </Box>

          <Box
            sx={{
              display: { xs: "none", sm: "none", md: "flex" },
              gap: 1,
              height: "30%",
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
          <Box>{runbookDescription}</Box>

          <Box>
            Created at:{" "}
            {new Date(createdAt).toLocaleDateString("en-In", {
              day: "2-digit",

              month: "short",
              year: "numeric",
            })}
          </Box>

          <Box>
            Last edited at:{" "}
            {new Date(modifiedAt).toLocaleDateString("en-In", {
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

              backgroundColor: "grey.300",

              border: 1,
              borderColor: "grey.400",
              color: "grey.800",
              fontSize: "12px",
              padding: 0.7,
              fontWeight: "bold",
              borderRadius: 10,

              height: 35,
              width: 50,
              justifyContent: "center",
              alignItems: "center",

              wordBreak: "normal",
            }}
          >
            Draft
          </Box>
        </Box>
      </Box>

    </DataCardContainer>
  );
};

export default DraftRunbookCard;
