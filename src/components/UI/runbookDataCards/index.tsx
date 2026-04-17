import { Box, Button, Stack, Typography } from "@mui/material";
import React from "react";
import ActiveRunbookCard from "./ActiveRunbookCard";
import CompleteRunbookCard from "./CompleteRunbookCard";
import DraftRunbookCard from "./DraftRunbookCard";
import ReadyRunbookCard from "./ReadyRunbookCard";
import UpcomingRunbookCard from "./UpcomingRunbookCard";
import { RUNBOOK_STATUS } from "../../../constants/constants";
import RunbookAddStage from "../../../pages/runbookDetails/RunbookAddStageForm";
import { FormInputTextV2 } from "../InputFields";

const cardComponentMap: Record<string, React.FC<any>> = {
  [RUNBOOK_STATUS.ACTIVE]: ActiveRunbookCard,
  [RUNBOOK_STATUS.COMPLETED]: CompleteRunbookCard,
  [RUNBOOK_STATUS.DRAFT]: DraftRunbookCard,
  [RUNBOOK_STATUS.READY]: ReadyRunbookCard,
  [RUNBOOK_STATUS.UPCOMING]: UpcomingRunbookCard
  }
type RunbookDataCardProps = {
  data: any[];
  isMyTaskView?: boolean,
  isSimulate?:boolean; // optional flag
};

const RunbookDataCard = ({ data, isMyTaskView,isSimulate }: RunbookDataCardProps) => {
   return (
  <>
    {!data || data.length === 0 ? (
      <Box>
        <Box sx={{ p: 0 }}>
          <Box
            fullWidth
            variant="text"
           
            sx={{
              py: 1.5,
              textTransform: "none",
              backgroundColor: "#f9fafb",
              border: "1px dashed #d1d5db",
              borderRadius: "8px",
              color: "#4b5563",
              fontSize: "1rem",
              fontWeight: 500,
              display:"flex",
              justifyContent:"center"
            }}
          >
            No Runbooks Found
          </Box>
        </Box>
      </Box>
    ) : (
      <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap", justifyContent: "center" }}>
        {data.map((item: any) => {
          //const statusKey = item?.runbookStatus?.statusName;
          const statusKey = isSimulate ? "READY" : item?.runbookStatus?.statusName;
          const CardComponent = cardComponentMap[statusKey]  ;

          if (!CardComponent) return null;

          return (
            <CardComponent
              key={item.runbookId}
              item={item}
              isMyTaskView={isMyTaskView}
              isSimulate={isSimulate}
            />
          );
        })}
      </Box>
    )}
  </>
)}

//     <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap", justifyContent: "center" }}>
//       {data?.map((item: any) => {
//         const statusKey = item?.runbookStatus?.statusName;
//         const CardComponent = cardComponentMap[statusKey];
//         if (!CardComponent) return null;

//         return (
//           <CardComponent
//             key={item.runbookId}
//             item={item}
//           />
//         );
//       })}
//     </Box>
//   );
// };

export default RunbookDataCard;
