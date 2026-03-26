import { Box } from "@mui/material";
import ActiveRunbookCard from "./ActiveRunbookCard";
import CompleteRunbookCard from "./CompleteRunbookCard";
import DraftRunbookCard from "./DraftRunbookCard";
import ReadyRunbookCard from "./ReadyRunbookCard";
import UpcomingRunbookCard from "./UpcomingRunbookCard";

// 🔹 Map status → component
const cardComponentMap: Record<string, React.FC<any>> = {
  Active: ActiveRunbookCard,
  Complete: CompleteRunbookCard,
  Draft: DraftRunbookCard,
  Ready: ReadyRunbookCard,
  Upcoming: UpcomingRunbookCard,
};

const RunbookDataCard = ({ data }: { data: any[] }) => {
  return (
    <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
      {data && data.map((item: any, index: number) => {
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