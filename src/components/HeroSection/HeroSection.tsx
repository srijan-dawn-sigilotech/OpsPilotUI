import { Box, Typography } from '@mui/material'
import HeroCards from '../UI/HeroCards'
import { ImportContactsTwoTone } from '@mui/icons-material'
import MoreHorizTwoToneIcon from '@mui/icons-material/MoreHorizTwoTone';

interface HeroSectionProp{
    primaryLabel:string,
    secondaryLabel:string,
    userName:string|undefined
}

const HeroSection = ({primaryLabel,secondaryLabel,userName}:HeroSectionProp) => {

  return (
    <>
       <Box sx={{border:0,padding:0}}>
            <Box sx={{display:'flex', justifyContent:'space-between',paddingLeft:3,paddingRight:3,border:0}}>
                <Box>
                    <Typography sx={{fontWeight:'550',fontSize:25}}>{primaryLabel} <span className='capitalize'> {userName}</span></Typography>
                    <Typography sx={{fontSize:15,color:'grey'}}>{secondaryLabel}</Typography>
                </Box>
                <Box sx={{display: {xs:'none', md:'flex'}, alignItems: 'center'}}>This Week</Box>
            </Box>
            <Box sx={{border:0,display:'flex',gap:3,justifyContent:'center',padding:3,flexDirection:{xs:'column', md:'row'}}}>
                <HeroCards icon={ImportContactsTwoTone} bgColorIcon='#FEF9C2' colorIcon='#954535' title='Open Runbooks' count={0}/>
                <HeroCards icon={MoreHorizTwoToneIcon}  bgColorIcon='#DBFCE7' colorIcon='#00FF00' title='Inprogress Runbook'count={0}/>
                <HeroCards icon={ImportContactsTwoTone} bgColorIcon='#F2F4F7' colorIcon='#808080' title='Closed Runbooks'count={0}/>
            </Box>
        </Box>  
    </>
  )
}

export default HeroSection