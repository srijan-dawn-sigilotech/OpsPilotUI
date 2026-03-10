import { Box, ListItemButton, ListItemIcon, ListItemText } from '@mui/material'
import React from 'react'
import { NavLink } from 'react-router-dom'

interface NavItemProps{
    href:string,
    icon:React.ElementType,
    primaryLabel:string

}

const NavItem = ({icon: Icon,primaryLabel,href}: NavItemProps) => {
  return (
    <>
    <NavLink to={href}>
        <ListItemButton className="rounded-lg mb-0 bg-white/10 hover:bg-white/20 h-12 active:bg-white/20">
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
    </NavLink>
    </>
  )
}

export default NavItem