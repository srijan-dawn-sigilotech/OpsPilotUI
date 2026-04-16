import { Box, Button, ButtonBase, Typography } from "@mui/material"
import DataCardContainer from "../DataCardContainer"
import { RunbookButton } from "./RunbookButton"
import TrendingFlatIcon from '@mui/icons-material/TrendingFlat';
import RunbookProgressBar from "../RunbookProgressBar";
import MobileActionMenu from "./MobileActionMenu";
import { Navigate,useNavigate } from "react-router-dom";
import { ROUTES } from "../../../routes/Routes";

interface ActiveRunbookCardProps {
  item: any;
  isMyTaskView?: boolean; // Define the prop here
}
const ActiveRunbookCard = ({ item, isMyTaskView }: ActiveRunbookCardProps) => {
  const { runbookId,runbookName, runbookDescription, createdAt } = item; 
  const navigate = useNavigate();
  const handleClick = (): void => {
    {isMyTaskView?navigate(`/mytask/${runbookId}`):""}
  };
    const actions = [
        {
            label: "View run",
            icon: <TrendingFlatIcon />,
            onclick: (e: React.MouseEvent) => {
            e.stopPropagation(); 
            console.log("Action Button Clicked - Navigating to specific action...");
        }
        },
    ];
    return (
        <DataCardContainer>
            <ButtonBase
                onClick={()=>handleClick()}
                component="div"
                disableRipple
                sx={{ width: '100%', textAlign: 'left', display: 'block' }}>
                <Box sx={{ padding: 1 }}>
                    <Box sx={{ display: "flex", justifyContent: "space-between", gap: 1 }}>
                        <Box className="sm:block md:flex lg:flex sm:w-1/3 " sx={{ gap: 1, width: '60%' }}>
                            <Typography sx={{ wordBreak: "break-word", fontSize: '18px', fontWeight: 'bold' }}>{runbookName}</Typography>
                            <Box sx={{
                                display: { xs: "none", sm: "none", md: "flex" }, backgroundColor: '#e8f5e9', border: 1, borderColor: '#a5d6a7', color: '#2e7d55', fontSize: '12px', padding: 0.7, fontWeight: 'bold', borderRadius: 10,
                                height: '70%', justifyContent: "center", alignItems: "center", wordBreak: 'normal'
                            }}>Running</Box>
                        </Box>
                        {isMyTaskView?"":
                        (
                            <Box sx={{ display: { xs: "none", sm: "none", md: "flex" }, gap: 1, border: 0, height: 35 }}>
                            {actions.map((action, index) => (
                                <RunbookButton
                                    key={index}
                                    title={action.label}
                                    endicon={action.icon}
                                    onClick={(e: React.MouseEvent) => action.onclick(e)} 
                                />
                            ))}

                        </Box>
                        )
                        }
                        <Box sx={{ display: { xs: "flex", sm: "flex", md: "none" } }}>
                            <MobileActionMenu
                                actions={actions.map(({ label,onclick }) => ({ label,onclick }))} />
                        </Box>
                    </Box>

                    <Box sx={{ color: 'gray', marginBottom: 1 }}>
                        <Box>{runbookDescription}</Box>
                        <Box>Started: {new Date(createdAt).toLocaleDateString("en-In", {
                            day: "2-digit",
                            month: "short", year: "numeric", hour: "2-digit", minute: "2-digit",
                        })}</Box>
                    </Box>
                    <RunbookProgressBar />
                    <Box sx={{ display: { xs: "flex", sm: "flex", md: "none" }, alignItems: "center" }}>
                        <Box>Status:  &nbsp;</Box>
                        <Box
                            sx={{
                                display: "flex",
                                backgroundColor: '#e8f5e9', border: 1, borderColor: '#a5d6a7', color: '#2e7d55', fontSize: '12px', padding: 0.7, fontWeight: 'bold', borderRadius: 10,
                                height: 35, wordBreak: 'normal'
                            }}>Running</Box>
                    </Box>
                </Box>
            </ButtonBase>
        </DataCardContainer>
    )
}

export default ActiveRunbookCard;