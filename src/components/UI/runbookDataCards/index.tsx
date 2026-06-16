import { Box } from "@mui/material";
import React from "react";
import ActiveRunbookCard from "./ActiveRunbookCard";
import CompleteRunbookCard from "./CompleteRunbookCard";
import DraftRunbookCard from "./DraftRunbookCard";
import ReadyRunbookCard from "./ReadyRunbookCard";
import UpcomingRunbookCard from "./UpcomingRunbookCard";
import { RUNBOOK_STATUS } from "../../../constants/constants";
import theme from "../../../theme/Theme";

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
  <Box sx={{border:0,maxHeight: "calc(100vh - 200px)", overflowY: "auto", pt: 3, pb:5, pl:2, pr:2, m:2}}>
    {!data || data.length === 0 ? (
      <Box>
        <Box sx={{ p: 0 }}>
          <Box
            sx={{
              py: 1.5,
              textTransform: "none",
              backgroundColor: theme.palette.secondary.light,
              border: "1px dashed ",
              borderColor:theme.palette.secondary.main,
              borderRadius: "8px",
              color: theme.palette.secondary.main,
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
    </Box>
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
