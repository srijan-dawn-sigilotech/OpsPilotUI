import { Box, Typography } from '@mui/material'
import HeroCards from '../UI/HeroCards'
import { ImportContactsTwoTone } from '@mui/icons-material'
import MoreHorizTwoToneIcon from '@mui/icons-material/MoreHorizTwoTone';
import { useEffect } from 'react';
import { useRunbookStore } from '../../store/runbookStore';
import theme from '../../theme/Theme';

interface HeroSectionProp{
    primaryLabel:string,
    secondaryLabel:string,
    userName:string|undefined
}


const HeroSection = ({primaryLabel,secondaryLabel,userName}:HeroSectionProp) => {
    const { fetchCounts,runbookCounts } = useRunbookStore();
    //  useEffect(() => {
    //     fetchCounts();
    // }, [fetchCounts]);

    // Mapping counts safely, defaulting to 0 if the key doesn't exist yet
    const openCount = (runbookCounts?.READY ?? 0) + (runbookCounts?.UPCOMING ?? 0);
    const inProgressCount = runbookCounts?.ACTIVE ?? 0;
    const closedCount = runbookCounts?.COMPLETED ?? 0;

  useEffect(() => {
    fetchCounts();
  }, []);
  return (
    <>
       <Box sx={{border:0,padding:0}}>
            <Box sx={{display:'flex', justifyContent:'space-between',paddingLeft:3,paddingRight:3,border:0}}>
                <Box>
                    <Typography sx={{fontWeight:'550',fontSize:25}}>{primaryLabel} <span className='capitalize'> {userName}</span></Typography>
                    <Typography sx={{fontSize:15,color:'grey'}}>{secondaryLabel}</Typography>
                </Box>
                <Box sx={{display: {xs:'none', md:'flex'}, alignItems: 'center'}}>-</Box>
            </Box>
            <Box sx={{border:0,display:'flex',gap:3,justifyContent:'center',padding:3,flexDirection:{xs:'column', md:'row'}}}>
                <HeroCards icon={ImportContactsTwoTone} bgColorIcon={theme.palette.runbookStatuses.upcoming.bg} colorIcon={theme.palette.runbookStatuses.upcoming.main} title='Open Runbooks' count={openCount}/>
                <HeroCards icon={MoreHorizTwoToneIcon}  bgColorIcon={theme.palette.runbookStatuses.active.bg} colorIcon={theme.palette.runbookStatuses.active.main} title='Inprogress Runbook'count={inProgressCount}/>
                <HeroCards icon={ImportContactsTwoTone} bgColorIcon={theme.palette.runbookStatuses.completed.bg} colorIcon={theme.palette.runbookStatuses.completed.main} title='Closed Runbooks'count={closedCount}/>
            </Box>
        </Box>  
    </>
  )
}

export default HeroSection;