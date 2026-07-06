import * as React from "react";
import Button from "@mui/material/Button";
import Popper from "@mui/material/Popper";
import Grow from "@mui/material/Grow";
import Paper from "@mui/material/Paper";
import ClickAwayListener from "@mui/material/ClickAwayListener";
import MenuList from "@mui/material/MenuList";
import MenuItem from "@mui/material/MenuItem";
import MoreVertOutlinedIcon from '@mui/icons-material/MoreVertOutlined';
import { Box, type SxProps } from "@mui/material";
import type { Theme } from "@emotion/react";


type MobileActionMenuProp = {
  actions: {
    label: string;
    onClick?: () => void;
    icon?: React.ReactNode;
    sx?: SxProps<Theme>;
  }[];
  threeDotbuttonSx?: SxProps<Theme>; 
};


export default function MobileActionMenu({ actions,threeDotbuttonSx  }: MobileActionMenuProp) {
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

     const handleActionClick = (_event: React.MouseEvent, actionOnClick: () => void) => {
        actionOnClick();
        setOpen(false);  
        };
  return (
    <>
      {/* <Button ref={anchorRef} onClick={handleToggle}>
        <MoreHorizOutlinedIcon sx={{ backgroundColor: "grey.300", color: "grey.600", borderRadius: 50 }} />
      </Button> */}

      <Button ref={anchorRef} onClick={handleToggle}
        sx={{ minWidth: 'auto', paddingRight: 1, ...threeDotbuttonSx, }}>
        <MoreVertOutlinedIcon sx={{ color: "grey.600" }} />
      </Button>

      <Popper open={open} anchorEl={anchorRef.current} placement="bottom-start" transition >
        {({ TransitionProps }) => (
          <Grow {...TransitionProps}>
            <Paper>
              <ClickAwayListener onClickAway={handleClose}>
                <MenuList>
                  {actions.map((action, index) => (
                    <MenuItem
                      key={index}
                      onClick={(e) => handleActionClick(e, action.onClick!)}
                      sx={{ display: "flex", alignItems: "center", gap: 1, ...action.sx }}
                    >
                      {/* Icon */}
                      {action.icon && (
                        <Box sx={{ display: "flex",justifyContent:"center", alignItems: "center", width: 24,height:24,border:0, fontSize: "12px", }}>
                          {action.icon}
                        </Box>
                      )}

                      {/* Label */}
                      {action.label}
                  </MenuItem>
                  ))}
                </MenuList>
              </ClickAwayListener>
            </Paper>
          </Grow>
        )}
      </Popper>
      {/* <Popper open={open} anchorEl={anchorRef.current} placement="bottom-start" transition>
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
      </Popper> */}
    </>
  );
}