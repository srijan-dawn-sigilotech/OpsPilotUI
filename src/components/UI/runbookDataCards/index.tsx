import { Box } from "@mui/material";
import ActiveRunbookCard from "./ActiveRunbookCard";
import CompleteRunbookCard from "./CompleteRunbookCard";
import DraftRunbookCard from "./DraftRunbookCard";
import ReadyRunbookCard from "./ReadyRunbookCard";
import UpcomingRunbookCard from "./UpcomingRunbookCard";


const datacards = [
  {
    runbookId: 0,
    title: "New Employee Onboarding — Engineering",
    desc: "HR Onboarding",
    status: "Draft",
    createdAt: "2026-03-24T12:28:50.784Z",
  },
  {
    runbookId: 1,
    title: "Server Deployment",
    desc: "DevOps",
    status: "Active",
    createdAt: "2026-03-20T10:00:00.000Z",
  },
  {
    runbookId: 2,
    title: "Security Audit",
    desc: "Compliance",
    status: "Complete",
    createdAt: "2026-03-18T09:00:00.000Z",
  },
  {
    runbookId: 3,
    title: "Release Checklist",
    desc: "Pre-production validation",
    status: "Ready",
    createdAt: "2026-03-22T08:30:00.000Z",
  },
  {
    runbookId: 4,
    title: "Quarterly Backup Plan",
    desc: "Infrastructure",
    status: "Upcoming",
    createdAt: "2026-03-25T09:15:00.000Z",
  },
];

const cardComponentMap: Record<string, React.FC<any>> = {
  Active: ActiveRunbookCard,
  Complete: CompleteRunbookCard,
  Draft: DraftRunbookCard,
  Ready: ReadyRunbookCard,
  Upcoming: UpcomingRunbookCard,
};


const statusOrder = ["Draft", "Upcoming", "Ready", "Active", "Complete"];

const RunbookDataCard = () => {
 
  const groupedData = datacards.reduce((acc, item) => {
    if (!acc[item.status]) {
      acc[item.status] = [];
    }
    acc[item.status].push(item);
    return acc;
  }, {} as Record<string, typeof datacards>);

  return (
    <Box>
      {statusOrder.map((status) => {
        const items = groupedData[status];
        if (!items) return null;

        const CardComponent = cardComponentMap[status];
        if (!CardComponent) return null;

        return (
          <Box key={status}>
            {/* 🔹 Cards */}
            <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
              {items.map((item) => (
                <CardComponent
                  key={item.runbookId}
                  title={item.title}
                  desc={item.desc}
                  status={item.status}
                  createdAt={item.createdAt}
                />
              ))}
            </Box>
          </Box>
        );
      })}
    </Box>
  );
};

export default RunbookDataCard;