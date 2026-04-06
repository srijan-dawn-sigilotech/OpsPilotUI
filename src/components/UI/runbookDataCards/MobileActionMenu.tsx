import * as React from "react";
import Button from "@mui/material/Button";
import Popper from "@mui/material/Popper";
import Grow from "@mui/material/Grow";
import Paper from "@mui/material/Paper";
import ClickAwayListener from "@mui/material/ClickAwayListener";
import MenuList from "@mui/material/MenuList";
import MenuItem from "@mui/material/MenuItem";
import MoreHorizOutlinedIcon from '@mui/icons-material/MoreHorizOutlined';
import MoreVertOutlinedIcon from '@mui/icons-material/MoreVertOutlined';


type MobileActionMenuProp = {
  actions: { label: string }[];
};


export default function MobileActionMenu({ actions }: MobileActionMenuProp) {
  const [open, setOpen] = React.useState(false);
  const anchorRef = React.useRef<HTMLButtonElement>(null);

  const handleToggle = () => {
    setOpen((prev) => !prev);
  };

  const handleClose = (event: Event | React.SyntheticEvent) => {
    if (
      anchorRef.current &&
      anchorRef.current.contains(event.target as HTMLElement)
    ) {
      return;
    }
    setOpen(false);
  };

     const handleActionClick = (event: React.MouseEvent, actionOnClick: () => void) => {
        actionOnClick();
        setOpen(false);  
        };
  return (
    <>
      {/* <Button ref={anchorRef} onClick={handleToggle}>
        <MoreHorizOutlinedIcon sx={{ backgroundColor: "grey.300", color: "grey.600", borderRadius: 50 }} />
      </Button> */}

      <Button ref={anchorRef} onClick={handleToggle}
        sx={{ minWidth: 'auto', padding: 0, right: -15, top: -10 }}>
        <MoreVertOutlinedIcon sx={{ color: "grey.600" }} />
      </Button>


      <Popper open={open} anchorEl={anchorRef.current} placement="bottom-start" transition>
        {({ TransitionProps }) => (
          <Grow {...TransitionProps}>
            <Paper>
              <ClickAwayListener onClickAway={handleClose}>
                <MenuList>
                  {actions.map((action, index) => (
                    <MenuItem key={index} onClick={(e)=>handleActionClick(e,action.onClick)}>
                      {action.label}
                    </MenuItem>
                  ))}
                </MenuList>
              </ClickAwayListener>
            </Paper>
          </Grow>
        )}
      </Popper>
    </>
  );
}