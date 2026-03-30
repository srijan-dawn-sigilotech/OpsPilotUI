import { Box } from "@mui/material";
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

const RunbookDataCard = ({ data }: { data: any[] }) => {
  console.log("Received data in RunbookDataCard:", data);
  return (
    <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
      {data && data.map((item: any, index: number) => {
        const CardComponent = cardComponentMap[item?.runbookStatus?.statusName];
        if (!CardComponent) return null;

        return (
          <>
          {console.log({item})}
          {/* <CardComponent
            key={`${item.runbookId}-${index}`} // ✅ unique key
            title={item.runbookName}
            desc={item.runbookDescription}
            status={item.status}
            createdAt={item.createdAt}
          /> */}
          <CardComponent
            item={item}
          />
          </>
        );
      })}
    </Box>
  );
};

export default RunbookDataCard;