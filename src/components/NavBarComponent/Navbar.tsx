import React, { useState } from "react";
import {
  Box,
  Typography,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Collapse
} from "@mui/material";

import {
  HomeOutlined,
  FolderOutlined,
  ExpandLess,
  ExpandMore,
  PlayArrowOutlined,
  CalendarMonth ,
  EditOutlined,
  CheckCircleOutline,
  DoneAllOutlined,
  SettingsOutlined,
  ListOutlined,
  ImportContactsOutlined
} from "@mui/icons-material";
import NavItem from "./NavItem/NavItem";
import { useAuth } from "../../hooks/UseAuth";

const Navbar: React.FC = () => {
  const [openRunbooks, setOpenRunbooks] = useState<boolean>(true);
  const { role } = useAuth();
 
  console.log(role);

  return (
    <Box className="w-67.5 h-screen bg-[#0077D4] text-white flex flex-col ">

    <Box className="flex-1 overflow-y-auto p-0" >

      {/* Logo */}
      <Box className=" border-b  border-[#3e8dc9]">
        <Box className="flex items-center gap-3 mb-0 p-5">
        <Box className="w-10 h-7 rounded-md bg-linear-to-r from-lime-400 to-emerald-400 " />
        <Typography variant="h6" className="font-semibold">
          OpsPilot
        </Typography>
       </Box>
       </Box>
    
      <List className="flex-1 border-0 p-4 border-white">

        {/* Home */}
        {role==='"commander"' && <NavItem icon={HomeOutlined} primaryLabel="Home"/>}
       

        {/* My Runbooks */}
        {role==='"commander"'?
        <ListItemButton
          onClick={() => setOpenRunbooks(!openRunbooks)}
          className="rounded-lg h-12 mb-0 bg-white/10 hover:bg-white/20"
        >
          <Box className="flex justify-center items-center rounded-lg mb-0 bg-transparent hover:bg-white/20 h-12 w-full border-0">
          <ListItemIcon className=" border-0 max-h-full flex items-center justify-center border-white pt-1">
            <ImportContactsOutlined className="text-white" />
          </ListItemIcon>
          <ListItemText className="max-h-full border-0  flex items-center text-xl pt-1.5"
                    primary="My Runbook"
                    slotProps={{primary:{fontSize:15,color:"white",fontWeight:"bold"}}} 
              />
          <Box className="max-h-full  flex items-center">
              {openRunbooks ? (
                <ExpandLess className="text-white " />
              ) : (
                <ExpandMore className="text-white" />
              )}
          </Box>
        </Box>
        </ListItemButton> :""}

        <Collapse in={openRunbooks} timeout="auto" unmountOnExit>
        <Box className=" bg-white/10 rounded-lg m-2 ">
          <List component="div" disablePadding className="ml-8">

             
            
            <ListItemButton className="rounded-md h-8">
              <ListItemIcon className=" flex justify-end pr-2">
                <PlayArrowOutlined className="text-white" />
              </ListItemIcon>
              <ListItemText 
                primary={
                <span className="text-[13px] text-white">
                  Active
                </span>} />
            </ListItemButton>

            <ListItemButton className="rounded-md h-8">
              <ListItemIcon className=" flex justify-end border-0 pr-2 ">
                <CalendarMonth className="text-white text-sm" />
              </ListItemIcon>
              <ListItemText 
                primary={
                <span className="text-[13px] text-white">
                  Upcoming
                </span>} />
            </ListItemButton>

            <ListItemButton className="rounded-md h-8">
              <ListItemIcon className="flex justify-end border-0 pr-2">
                <EditOutlined className="text-white text-sm" />
              </ListItemIcon>
              <ListItemText  primary={
                <span className="text-[13px] text-white">
                  Draft
                </span>} />
            </ListItemButton>

              <ListItemButton className="rounded-md h-8">
              <ListItemIcon className="flex justify-end border-0 pr-2">
                <CheckCircleOutline className="text-white text-sm" />
              </ListItemIcon>
              <ListItemText  primary={
                <span className="text-[13px] text-white">
                  Ready
                </span>} />
            </ListItemButton>

             <ListItemButton className="rounded-md h-8">
              <ListItemIcon className="flex justify-end border-0 pr-2">
                <DoneAllOutlined className="text-white text-sm" />
              </ListItemIcon>
              <ListItemText  primary={
                <span className="text-[13px] text-white">
                  Completed
                </span>} />
            </ListItemButton>

          </List>
          </Box>
        </Collapse>

             

        <NavItem icon={ListOutlined} primaryLabel="My Tasks" />

          </List>
      

     </Box>     
    <Box className="p-0 border-t border-white/20 pt-2 pb-2">
       

    <NavItem icon={SettingsOutlined} primaryLabel="Settings" />

      
      </Box>
    </Box>
  );
};

export default Navbar;