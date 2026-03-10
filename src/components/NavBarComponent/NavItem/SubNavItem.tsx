import { Box, ListItemButton, ListItemIcon, ListItemText } from '@mui/material'
import React from 'react'
import { NavLink } from 'react-router-dom'

interface SubNavItemProps{
    icon:React.ElementType,
    primaryLabel:string,
     href:string,
}

const SubNavItem = ({icon: Icon,primaryLabel,href}: SubNavItemProps) => {
  return (
    <>
      <NavLink to={href} >
         <ListItemButton className="rounded-md h-8 ">
              <ListItemIcon className=" flex justify-end pr-2 " >
                <Icon className="text-white" sx={{fontSize:20}}   />
              </ListItemIcon>
               <ListItemText className=" flex items-center"
                    primary={primaryLabel}
                    slotProps={{primary:{fontSize:13,color:"white"}}} 
                   />

            </ListItemButton>
        </NavLink>
    </>
  )
}

export default SubNavItem