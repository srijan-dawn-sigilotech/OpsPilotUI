import { Box, Typography } from "@mui/material"
import DataCardContainer from "../DataCardContainer"
import { RunbookButton } from "./RunbookButton"
import TrendingFlatIcon from '@mui/icons-material/TrendingFlat';
import MobileActionMenu from "./MobileActionMenu";

// type CompleteRunbookCardProp = {
//   title: string,
//   desc: string,
//   createdBy: string,
// }
const CompleteRunbookCard = ({ item }: { item: any }) => {
  console.log("Rendering DraftRunbookCard with item:", item);
  const { runbookName, runbookDescription, createdAt } = item;
  
  const actions = [
    {
      label: "Open runbook",
      icon: <TrendingFlatIcon />,
    },
    {
      label: "Post-run report",
    },
  ];
  return (
    <DataCardContainer>
      <Box sx={{ padding: 1 }}>
        <Box sx={{ display: "flex", justifyContent: "space-between", gap: 1 }}>
          <Box className="sm:block md:flex lg:flex sm:w-1/3 " sx={{ gap: 1, width: '50%' }}>
            <Typography sx={{ wordBreak: "break-word", fontSize: '18px', fontWeight: 'bold' }}>{runbookName}</Typography>
            <Box sx={{
              display: { xs: "none", sm: "none", md: "flex" }, backgroundColor: '#e0f2f1', border: 1, borderColor: '#81cbc4', color: '#00695c', fontSize: '12px', padding: 0.7, fontWeight: 'bold', borderRadius: 10,
              height: '70%', justifyContent: "center", alignItems: "center", wordBreak: 'normal'
            }}>Completed</Box>
          </Box>
          <Box sx={{ display: { xs: "none", sm: "none", md: "flex" }, gap: 1, border: 0, height: 35 }}>
            <RunbookButton title="Open runbook" endicon={<TrendingFlatIcon />} />
            <RunbookButton title="Post-run report" />
            {/* <RunbookButton title="Re-use as template"  endicon={<TrendingFlatIcon/>} /> */}
          </Box>
          <Box sx={{ display: { xs: "flex", sm: "flex", md: "none" } }}>
            {/* <MoreHorizOutlinedIcon sx={{backgroundColor:"grey.300", color:"grey.600",borderRadius:50}}/> */}
            <MobileActionMenu
              actions={actions.map(({ label }) => ({ label }))} />
          </Box>
        </Box>
        <Box sx={{ color: 'gray', marginBottom: 1 }}>
          <Box>{runbookDescription}</Box>
          <Box>Completed: {new Date(createdAt).toLocaleDateString("en-In", {
            day: "2-digit",
            month: "short", year: "numeric"
          })}</Box>
        </Box>

        <Box sx={{ display: { xs: "flex", sm: "flex", md: "none" }, alignItems: "center" }}>
          <Box>Status:  &nbsp;</Box>
          <Box
            sx={{
              display: "flex",
              backgroundColor: '#e0f2f1', border: 1, borderColor: '#81cbc4', color: '#00695c', fontSize: '12px', padding: 0.7, fontWeight: 'bold', borderRadius: 10,
              height: 35, wordBreak: 'normal'
            }}>Completed</Box>
        </Box>
      </Box>
    </DataCardContainer>
  )
}

export default CompleteRunbookCard;