import { Box, Typography } from "@mui/material"
import DataCardContainer from "../DataCardContainer"
import { RunbookButton } from "./RunbookButton"
import TrendingFlatIcon from '@mui/icons-material/TrendingFlat';
import MobileActionMenu from "./MobileActionMenu";


type UpcomingRunbookCardProp={
    title:string,
    desc:string,
    createdBy:string,
}
const UpcomingRunbookCard = ({title,desc,createdBy}:UpcomingRunbookCardProp) => {
  
  
    
     const actions = [
    {
      label: "Prepare",
      icon: <TrendingFlatIcon />,
      onClick: () => {
        console.log("Prepare clicked");
      },
    },
    {
      label: "View",
      onClick: () => {
        console.log("View clicked");
      },
    },
  ];

    return (
    <DataCardContainer>
        <Box sx={{padding:1}}>
            <Box sx={{display:"flex",justifyContent:"space-between", gap:1}}>
                <Box className="sm:block md:flex lg:flex sm:w-1/3 "  sx={{gap:1, width: '60%'}}>
                    <Typography sx={{wordBreak:"break-word",fontSize:'18px',fontWeight:'bold'}}>{title}</Typography>
                    <Box sx={{display:{xs:"none",sm:"none",md:"flex"},backgroundColor:'#ede9fe',border:1,borderColor:'#c4b5fd',color:'#5b2eb8',fontSize:'12px',padding:0.7,fontWeight:'bold',borderRadius:10,
                    height:'70%',justifyContent:"center",alignItems:"center",wordBreak:'normal'}}>Scheduled</Box>
                </Box>
                <Box sx={{display:{xs:"none",sm:"none",md:"flex"},gap:1,border:0,height:35}}>
                     {actions.map((action, index) => (
                            <RunbookButton
                            key={index}
                            title={action.label}
                            endicon={action.icon}
                            onClick={action.onClick}
                            />
                        ))}
                </Box>
                    <Box sx={{display:{xs:"flex",sm:"flex",md:"none"}}}>
                        {/* <MoreHorizOutlinedIcon sx={{backgroundColor:"grey.300", color:"grey.600",borderRadius:50}}/> */}
                       
                       <MobileActionMenu actions={actions.map(({ label }) => ({ label }))}/>
                    </Box>
                </Box>

            <Box sx={{color:'gray',marginBottom:1}}>
                    <Box>{desc}</Box>
                    <Box>Upcoming: {new Date(createdBy).toLocaleDateString("en-In",{day:"2-digit",
                        month: "short",year: "numeric",hour: "2-digit",minute: "2-digit",})}
                        </Box>
                    <Box>Manual Start</Box>
            </Box>
            <Box sx={{display:{xs:"flex",sm:"flex",md:"none"},alignItems:"center"}}>
                <Box>Status:  &nbsp;</Box>
                <Box 
                sx={{ 
                    display:"flex",
                   backgroundColor:'#ede9fe',border:1,borderColor:'#c4b5fd',color:'#5b2eb8',fontSize:'12px',padding:0.7,fontWeight:'bold',borderRadius:10,
                    height:35,wordBreak:'normal'}}>Scheduled</Box>
             </Box>
        </Box>
    </DataCardContainer>
  )
}

export default UpcomingRunbookCard;