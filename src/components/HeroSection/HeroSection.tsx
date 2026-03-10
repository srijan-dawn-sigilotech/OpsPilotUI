import { Box, Container, Typography } from '@mui/material'
import React from 'react'
import HomeCards from '../UI/HomeCards'
import { ImportContactsTwoTone } from '@mui/icons-material'
import MoreHorizTwoToneIcon from '@mui/icons-material/MoreHorizTwoTone';

interface HeroSectionProp{
    primaryLabel:string,
    secondaryLabel:string,
    userName:string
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
                <Box sx={{display:'flex',alignItems:'center'}}>This Week</Box>
            </Box>
            <Box sx={{border:0,display:'flex',gap:3,justifyContent:'center',padding:3}}>
                <HomeCards icon={ImportContactsTwoTone} bgColorIcon='#FEF9C2' colorIcon='#954535' title='Open Runbooks'/>
                <HomeCards icon={MoreHorizTwoToneIcon} bgColorIcon='#DBFCE7' colorIcon='#00FF00' title='Inprogress Runbook'/>
                <HomeCards icon={ImportContactsTwoTone} bgColorIcon='#F2F4F7' colorIcon='#808080' title='Closed Runbooks'/>
            </Box>
        </Box>  
    </>
  )
}

export default HeroSection