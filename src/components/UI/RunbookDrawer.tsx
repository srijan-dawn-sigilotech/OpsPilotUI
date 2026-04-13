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
  // const handleInternalClick = (
  //   event: React.KeyboardEvent | React.MouseEvent,
  // ) => {
  //   if (
  //     event.type === "keydown" &&
  //     ((event as React.KeyboardEvent).key === "Tab" ||
  //       (event as React.KeyboardEvent).key === "Shift")
  //   ) {
  //     return;
  //   }
  //   console.log(isOpen, onClose);
  //   // onClose();
  // };

  const list = (
    <Box
      sx={{  padding:0 , width: { 
      xs: 'calc(100vw - 0px)', 
      sm: 400 
    },}}
      // onClick={handleInternalClick}
      // onKeyDown={handleInternalClick}
    >
      <List sx={{padding:0}}>{children}</List>

      {/* <Box
        sx={{
          position: "fixed",
          bottom: 0,
          borderTop: 0,
          boxShadow: "inset 0px 10px 15px -10px rgba(0,0,0,0.1)",
          height: "10%",
          width: 450,
          p: 2,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          bgcolor: "white", // Ensures content doesn't show behind it
        }}
      >
       
        <Button
          variant="outlined"
          color="error"
          startIcon={<DeleteOutlineIcon />}
          sx={{
            textTransform: "none",
            borderColor: "#ffcccb",
            color: "#d32f2f",
          }}
        >
          Delete
        </Button>

       
        <Box sx={{ display: "flex", gap: 1 }}>
          <Button
            onClick={onClose}
            sx={{ textTransform: "none", color: "black" }}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            sx={{ textTransform: "none", borderRadius: 2, px: 3 }}
          >
            Save
          </Button>
        </Box>
      </Box> */}
    </Box>
  );

  return (
    <Drawer anchor="right" open={isOpen} onClose={onClose} disableEnforceFocus disableRestoreFocus>
      {list}
    </Drawer>
  );
}
