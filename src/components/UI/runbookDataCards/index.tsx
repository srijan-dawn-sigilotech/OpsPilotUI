import { Box } from "@mui/material";
import React from "react";
import ActiveRunbookCard from "./ActiveRunbookCard";
import CompleteRunbookCard from "./CompleteRunbookCard";
import DraftRunbookCard from "./DraftRunbookCard";
import ReadyRunbookCard from "./ReadyRunbookCard";
import UpcomingRunbookCard from "./UpcomingRunbookCard";
import { RUNBOOK_STATUS } from "../../../constants/constants";

const cardComponentMap: Record<string, React.FC<any>> = {
  [RUNBOOK_STATUS.ACTIVE]: ActiveRunbookCard,
  [RUNBOOK_STATUS.COMPLETED]: CompleteRunbookCard,
  [RUNBOOK_STATUS.DRAFT]: DraftRunbookCard,
  [RUNBOOK_STATUS.READY]: ReadyRunbookCard,
  [RUNBOOK_STATUS.UPCOMING]: UpcomingRunbookCard,
};

const RunbookDataCard = ({ data }: { data: any[] }) => {
  return (
    <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap", justifyContent: "center" }}>
      {data?.map((item: any) => {
        const statusKey = item?.runbookStatus?.statusName;
        const CardComponent = cardComponentMap[statusKey];

        if (!CardComponent) return null;

        return (
          <>
         
          {/* <CardComponent
            key={`${item.runbookId}-${index}`} // ✅ unique key
            title={item.runbookName}
            desc={item.runbookDescription}
            status={item.status}
            createdAt={item.createdAt}
          /> */}
          <CardComponent
            key={item.runbookId}
            item={item}
          />
        );
      })}
    </Box>
  );
};

export default RunbookDataCard;
