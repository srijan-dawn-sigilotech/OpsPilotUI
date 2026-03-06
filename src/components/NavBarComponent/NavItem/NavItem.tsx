import { Box, ListItemButton, ListItemIcon, ListItemText } from '@mui/material'
import React from 'react'

interface NavItemProps{
    icon:React.ElementType,
    primaryLabel:string
}

const NavItem = ({icon: Icon,primaryLabel}: NavItemProps) => {
  return (
    <>
        <ListItemButton className="rounded-lg mb-0 bg-white/10 hover:bg-white/20 h-12 ">
          <Box className="flex justify-center items-center rounded-lg mb-0 bg-transparent hover:bg-white/20 h-12 w-full border-0 ">
            <ListItemIcon className="border-0 h-full flex justify-center items-center border-white ">
              <Icon className="text-white" />
            </ListItemIcon>
            <ListItemText className="h-full border-0  flex items-center text-xl pt-1.5"
                    primary={primaryLabel}
                    slotProps={{primary:{fontSize:15,color:"white",fontWeight:"bold"}}} 
                   />
          </Box>
        </ListItemButton>
    </>
  )
}

export default NavItem