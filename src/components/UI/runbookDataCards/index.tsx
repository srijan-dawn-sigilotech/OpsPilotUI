import { Box, Card, CardActionArea, CardContent, Typography } from "@mui/material";
import PlayArrowOutlined from "@mui/icons-material/PlayArrowOutlined";
import DoneAllOutlined from "@mui/icons-material/DoneAllOutlined";
import EditOutlined from "@mui/icons-material/EditOutlined";
import CheckCircleOutline from "@mui/icons-material/CheckCircleOutline";
import CalendarMonth from "@mui/icons-material/CalendarMonth";
import { getAllRunbooks } from "../../../services/runbook";
import React, { useEffect, useState } from "react";
import ActiveRunbookCard from "./ActiveRunbookCard";
import CompleteRunbookCard from "./CompleteRunbookCard";
import DraftRunbookCard from "./DraftRunbookCard";
import ReadyRunbookCard from "./ReadyRunbookCard";
import UpcomingRunbookCard from "./UpcomingRunbookCard";
import { RUNBOOK_STATUS } from "../../../constants/constants";

// 🔹 Map status → component
const cardComponentMap: Record<string, React.FC<any>> = {
  [RUNBOOK_STATUS.ACTIVE]: ActiveRunbookCard,
  [RUNBOOK_STATUS.COMPLETED]: CompleteRunbookCard,
  [RUNBOOK_STATUS.DRAFT]: DraftRunbookCard,
  [RUNBOOK_STATUS.READY]: ReadyRunbookCard,
  [RUNBOOK_STATUS.UPCOMING]: UpcomingRunbookCard,
};

type RunbookDataCardProps = {
  data: any[];
  selectedStatusId: number;
  onStatusChange: (statusId: number) => void;
};

const statusOptions = [
  { id: 4, key: RUNBOOK_STATUS.ACTIVE, label: "Active", icon: PlayArrowOutlined, bgColorIcon: "#DBFCE7", colorIcon: "#00A152" },
  { id: 2, key: RUNBOOK_STATUS.UPCOMING, label: "Upcoming", icon: CalendarMonth, bgColorIcon: "#FFF0E6", colorIcon: "#C2561A" },
  { id: 1, key: RUNBOOK_STATUS.DRAFT, label: "Draft", icon: EditOutlined, bgColorIcon: "#FEF9C2", colorIcon: "#954535" },
  { id: 3, key: RUNBOOK_STATUS.READY, label: "Ready", icon: CheckCircleOutline, bgColorIcon: "#E8F0FF", colorIcon: "#2F5CCB" },
  { id: 5, key: RUNBOOK_STATUS.COMPLETED, label: "Completed", icon: DoneAllOutlined, bgColorIcon: "#F2F4F7", colorIcon: "#808080" },
];

const RunbookDataCard = ({ data, selectedStatusId, onStatusChange }: RunbookDataCardProps) => {
  const [statusCounts, setStatusCounts] = useState<Record<number, number>>({});

  useEffect(() => {
    const fetchCounts = async () => {
      try {
        const responses = await Promise.all(
          statusOptions.map((status) => getAllRunbooks(status.id))
        );
        const counts: Record<number, number> = {};
        responses.forEach((res, index) => {
          const statusId = statusOptions[index].id;
          const list = Array.isArray(res?.data) ? res.data : [];
          counts[statusId] = list.length;
        });
        setStatusCounts(counts);
      } catch (error) {
        console.error("Failed to fetch runbook counts:", error);
      }
    };

    fetchCounts();
  }, []);

  console.log("Received data in RunbookDataCard:", data);
  return (
    <>
      <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap", pb: 2, justifyContent: "center" }}>
        {statusOptions.map((status) => {
          const isSelected = selectedStatusId === status.id;
          const IconComponent = status.icon;
          return (
            <Card
              key={status.key}
              sx={{
                borderRadius: 3,
                boxShadow: 2,
                minWidth: 160,
                transition: "0.2s",
                border: isSelected ? "2px solid #111827" : "2px solid transparent",
                backgroundColor: isSelected ? "#F9FAFB" : "#FFFFFF",
                "&:hover": { boxShadow: 2 },
              }}
            >
              <CardActionArea
                onClick={() => onStatusChange(status.id)}
                disableRipple
                sx={{
                  "&:hover .MuiCardActionArea-focusHighlight": { opacity: 0 },
                }}
              >
                <CardContent>
                  <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 2 }}>
                    <Typography sx={{ fontWeight: 600 }}>{status.label}</Typography>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      <Box
                        sx={{
                          borderRadius: "50%",
                          height: 32,
                          width: 32,
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                          backgroundColor: status.bgColorIcon,
                        }}
                      >
                        <IconComponent sx={{ fontSize: 18, color: status.colorIcon }} />
                      </Box>
                      <Typography sx={{ fontWeight: 700, fontSize: 16 }}>
                        {statusCounts[status.id] ?? 0}
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
              </CardActionArea>
            </Card>
          );
        })}
      </Box>

      <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap", justifyContent: "center" }}>
        {data && data.map((item: any, index: number) => {
          const CardComponent = cardComponentMap[item?.runbookStatus?.statusName];
          if (!CardComponent) return null;

          return (
            <CardComponent
              key={`${item.runbookId}-${index}`}
              item={item}
            />
          );
        })}
      </Box>
    </>
  );
};

export default RunbookDataCard;
