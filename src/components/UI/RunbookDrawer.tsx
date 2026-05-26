import * as React from "react";
import { Box, Drawer, List } from "@mui/material";
type RunbookDrawerProp = {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
};

export default function RunbookDrawer({
  isOpen,
  onClose,
  children,
}: RunbookDrawerProp) {
  

  const list = (
    <Box
      sx={{  padding:0 , width: { 
      xs: 'calc(100vw - 0px)', 
      sm: 400 
    },}}
      
    >
      <List sx={{padding:0}}>{children}</List>

    </Box>
  );

  return (
    <Drawer anchor="right" open={isOpen} onClose={onClose} disableEnforceFocus disableRestoreFocus>
      {list}
    </Drawer>
  );
}
