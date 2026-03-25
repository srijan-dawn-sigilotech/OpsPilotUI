import { Box } from "@mui/material";
import ActiveRunbookCard from "./ActiveRunbookCard";
import CompleteRunbookCard from "./CompleteRunbookCard";
import DraftRunbookCard from "./DraftRunbookCard";
import ReadyRunbookCard from "./ReadyRunbookCard";
import UpcomingRunbookCard from "./UpcomingRunbookCard";

// 🔹 Data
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
    status: "Draft",
    createdAt: "2026-03-25T09:15:00.000Z",
  },
  {
    runbookId: 5,
    title: "Backup Verification",
    desc: "Infrastructure",
    status: "Upcoming",
    createdAt: "2026-03-25T10:00:00.000Z",
  },
];

// 🔹 Map status → component
const cardComponentMap: Record<string, React.FC<any>> = {
  Active: ActiveRunbookCard,
  Complete: CompleteRunbookCard,
  Draft: DraftRunbookCard,
  Ready: ReadyRunbookCard,
  Upcoming: UpcomingRunbookCard,
};

const RunbookDataCard = () => {
  return (
    <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
      {datacards.map((item, index) => {
        const CardComponent = cardComponentMap[item.status];
        if (!CardComponent) return null;

        return (
          <CardComponent
            key={`${item.runbookId}-${index}`} // ✅ unique key
            title={item.title}
            desc={item.desc}
            status={item.status}
            createdAt={item.createdAt}
          />
        );
      })}
    </Box>
  );
};

export default RunbookDataCard;