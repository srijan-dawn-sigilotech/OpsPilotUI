// import React, { useState } from "react";
// import {
//   Box,
//   Typography,
//   List,
//   ListItemButton,
//   ListItemIcon,
//   ListItemText,
  
//   Divider
// } from "@mui/material";

// import {

//   SettingsOutlined
// } from "@mui/icons-material";
// import NavItem from "./NavItem/NavItem";
// import { useAuth } from "../../UseAuthhooks/UseAuth";

// import { ROUTES } from "../../routes/Routes";
// import { menuConfig } from "./MenuConfig/MenuConfig";

// const Navbar: React.FC = () => {
//   const [openRunbooks, setOpenRunbooks] = useState<boolean>(false);
//   const { role } = useAuth();

//   const filteredMenu=menuConfig.filter(menu=>menu.roles.includes(role))
//   console.log(filteredMenu);
//   console.log(role);


// return (
//   <>
//   <Box className="w-72 h-screen bg-[#0077D4] text-white flex flex-col ">
//     {/* <Box className="flex-1 overflow-y-hidden pt-0" sx={{height:0, border:2, borderColor:"red"}} > */}
//          {/* Logo */}
//       <Box className="border-0 p-2 h-18.5 border-b border-blue-500" >
//         <Box className="flex items-center gap-3 mb-0 p-5 ">
//          <Box className="w-10 h-7 rounded-md bg-linear-to-r from-lime-400 to-emerald-400 " />
//           <Typography variant="h6" className="font-semibold">
//            OpsPilot
//          </Typography>
//        </Box>
       
//       </Box>
      
//     {/* </Box> */}
//     <Divider sx={{height:0, borderBottom:0, borderColor:"lightcyan", marginTop:0}}/>
 
//    <List className="flex-10">
//   {filteredMenu.map((menu) => {
    
//     if (menu) {
//       return (
//         <>
//           <ListItemButton
//             onClick={() => setOpenRunbooks(!openRunbooks)}
//             className="rounded-lg h-12 mb-0 bg-white/10 hover:bg-white/20"
//           >
//             <ListItemIcon className=" flex justify-center">
//               <menu.icon className="text-white " />
//             </ListItemIcon>

//             <ListItemText
//               primary={menu.label}
//               slotProps={{
//                 primary: { fontSize: 15, color: "white", fontWeight: "bold" }
//               }}
//             />

//             {/* {openRunbooks ? <ExpandLess /> : <ExpandMore />} */}
//           </ListItemButton>

//           {/* <Collapse in={openRunbooks}>
//             <Box className="bg-white/10 rounded-lg m-2">
//               <List className="ml-8">
//                 {menu.children.map((child) => (
//                   <SubNavItem
//                     href={child.path}
//                     icon={child.icon}
//                     primaryLabel={child.label}
//                   />
//                 ))}
//               </List>
//             </Box>
//           </Collapse> */}
//         </>
//       );
//     }
    

//     return (
      
//       <NavItem
//         icon={menu}
//         primaryLabel={menu}
//         href={menu}
//       />
      
//     );
//   })}
// </List>
// <List>
//   <Divider sx={{ borderColor: "" }} />
//   <NavItem href={ROUTES.settings} icon={SettingsOutlined} primaryLabel={"Settings"}/></List>
// </Box>


//   </>
//   // <Box className="w-67.5 h-screen bg-[#0077D4] text-white flex flex-col ">

//   //   <Box className="flex-1 overflow-y-auto p-0" >

//   //     {/* Logo */}
//   //     <Box className=" border-b  border-[#3e8dc9]">
//   //       <Box className="flex items-center gap-3 mb-0 p-5">
//   //       <Box className="w-10 h-7 rounded-md bg-linear-to-r from-lime-400 to-emerald-400 " />
//   //       <Typography variant="h6" className="font-semibold">
//   //         OpsPilot
//   //       </Typography>
//   //      </Box>
//   //      </Box>
    
//   //     <List className="flex-1 border-0 p-4 border-white">

//   //       {/* Home */}
//   //       {role==='commander' && <NavItem icon={HomeOutlined} primaryLabel="Home" href={ROUTES.home}/>}
       

//   //       {/* My Runbooks */}
//   //       {role==='commander'?
//   //       <ListItemButton
//   //         onClick={() => setOpenRunbooks(!openRunbooks)}
//   //         className="rounded-lg h-12 mb-0 bg-white/10 hover:bg-white/20"
//   //       >
//   //         <Box className="flex justify-center items-center rounded-lg mb-0 bg-transparent hover:bg-white/20 h-12 w-full border-0">
//   //         <ListItemIcon className=" border-0 max-h-full flex items-center justify-center border-white pt-1">
//   //           <ImportContactsOutlined className="text-white" />
//   //         </ListItemIcon>
//   //         <ListItemText className="max-h-full border-0  flex items-center text-xl pt-1.5"
//   //                   primary="My Runbook"
//   //                   slotProps={{primary:{fontSize:15,color:"white",fontWeight:"bold"}}} 
//   //             />
//   //         <Box className="max-h-full  flex items-center">
//   //             {openRunbooks ? (
//   //               <ExpandLess className="text-white " />
//   //             ) : (
//   //               <ExpandMore className="text-white" />
//   //             )}
//   //         </Box>
//   //       </Box>
//   //       </ListItemButton> :""}

//   //       <Collapse in={openRunbooks} timeout="auto" unmountOnExit>
//   //       <Box className=" bg-white/10 rounded-lg m-2 ">
//   //         <List component="div" disablePadding className="ml-8"> 
//   //           <SubNavItem icon={PlayArrowOutlined} primaryLabel="Active"/>
//   //           <SubNavItem icon={CalendarMonth} primaryLabel="Upcoming"/>
//   //           <SubNavItem icon={EditOutlined} primaryLabel="Draft"/>
//   //           <SubNavItem icon={CheckCircleOutline} primaryLabel="Ready"/>
//   //           <SubNavItem icon={DoneAllOutlined} primaryLabel="Completed"/>
//   //         </List>
//   //         </Box>
//   //       </Collapse>
        
//   //        {/* My Tasks */}
//   //       {role==="viewer" &&
//   //         <NavItem icon={ListOutlined} primaryLabel="My Tasks" />}

//   //     </List>
      

//   //    </Box>     
//   //     <Box className="p-0 border-t border-white/20 pt-2 pb-2">
//   //       <NavItem icon={SettingsOutlined} primaryLabel="Settings" href={ROUTES.settings}/>
//   //     </Box>
//   // </Box>
//   );
// };

// export default Navbar;


import * as React from 'react';
import { styled } from '@mui/material/styles';
import type { CSSObject, Theme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import MuiDrawer from '@mui/material/Drawer';

import List from '@mui/material/List';

import Typography from '@mui/material/Typography';

import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';

import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';

import { menuConfig } from './MenuConfig/MenuConfig';

import {NavLink } from 'react-router-dom';
import { useStore } from '../../store/user.Store';

const drawerWidth = 240;

const openedMixin = (theme: Theme): CSSObject => ({
  width: drawerWidth,
  transition: theme.transitions.create('width', {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.enteringScreen,
  }),
  overflowX: 'hidden',
});

const closedMixin = (theme: Theme): CSSObject => ({
  transition: theme.transitions.create('width', {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  overflowX: 'hidden',
  width: `calc(${theme.spacing(7)} + 1px)`,
  [theme.breakpoints.up('sm')]: {
    width: `calc(${theme.spacing(8)} + 1px)`,
  },
});







const Drawer = styled(MuiDrawer, { shouldForwardProp: (prop) => prop !== 'open' })(
  ({ theme }) => ({
    width: drawerWidth,
    flexShrink: 0,
    whiteSpace: 'nowrap',
    boxSizing: 'border-box',
    variants: [
      {
        props: ({ open }) => open,
        style: {
          ...openedMixin(theme),
          '& .MuiDrawer-paper': openedMixin(theme),
        },
      },
      {
        props: ({ open }) => !open,
        style: {
          ...closedMixin(theme),
          '& .MuiDrawer-paper': closedMixin(theme),
        },
      },
    ],
  }),
);

export default function MiniDrawer() {
  const [open, setOpen] = React.useState(true);


  const handleDrawerToggle = () => {
  setOpen((prev) => !prev);
  console.log(open)
};

const userDetails=useStore();
const userRole: string | undefined = userDetails?.role;
const filteredMenu = menuConfig.filter(menu =>
  menu.roles.includes(userRole as string)
);

  return (
    
  <>
    <Box>
          <Drawer variant="permanent" open={open} 
            sx={{
              height: "100vh",
              "& .MuiDrawer-paper": {
                transition: "all 0.4s ease",
              },
            }} className=''>
            <Box sx={{backgroundColor:'#0077D4',height:'100vh'}} >
            {/* <DrawerHeader sx={{boxShadow:'none'}}> */}
            <Box sx={{border:0}}>
            <Box className="border-0 p-0 h-18.5 border-b border-blue-500" >
            <Box sx={{paddingTop:3,paddingLeft:1.5, display:'flex',gap:1}}>
              <Box className="w-10 h-7 rounded-md bg-linear-to-r from-lime-400 to-emerald-400 " />
              {
                open===false?<Typography></Typography>: <Typography variant="h6" className="font-semibold" sx={{color:'white'}} >
              Riyaso
            </Typography>
              }
             
          </Box></Box>
            </Box>
            <Box sx={{width:'full',border:0,borderColor:'black', display:'flex', justifyContent:open===false?'center':'end'}} className=''>
               <IconButton onClick={handleDrawerToggle} >
               {
                open===false?
                <MenuIcon sx={[{color:'white',}, open && { display: 'none' }]}/>:
                <ChevronLeftIcon sx={[{color:'white'}, !open && { display: 'none' }]}/>
              }
                </IconButton> 
            </Box>
            {/* </DrawerHeader> */}
            {/* <Divider /> */}

            <List>
              {filteredMenu.map((menu) => (
                <NavLink to={menu.path}>
                <ListItem  disablePadding sx={{ display: 'block',color:'white' }}>
                  <ListItemButton
                    sx={[
                      {
                        minHeight: 48,
                        px: 2.5,
                      },
                      open
                        ? {
                            justifyContent: 'initial',
                          }
                        : {
                            justifyContent: 'center',
                          },
                    ]}
                  >
                    <ListItemIcon
                      sx={[
                        {
                          minWidth: 0,
                          justifyContent: 'center',
                          color:'white'
                        },
                        open
                          ? {
                              mr: 3,
                            }
                          : {
                              mr: 'auto',
                            },
                      ]}
                    >
                      <menu.icon/>
                      {/* {index % 2 === 0 ? <InboxIcon /> : <MailIcon />} */}
                    </ListItemIcon>
                    <ListItemText
                      primary={menu.label}
                      sx={[
                        open
                          ? {
                              opacity: 1,
                            }
                          : {
                              opacity: 0,
                            },
                      ]}
                    />
                  </ListItemButton>
                </ListItem>
                </NavLink>
              ))}
            </List>
           


         
            </Box>
          </Drawer>
        </Box>
    
  </>
  );
}