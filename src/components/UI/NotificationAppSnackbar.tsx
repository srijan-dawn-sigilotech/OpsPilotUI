import { Box, Slide, Snackbar, type SlideProps } from '@mui/material'
import React from 'react'

interface NotificationAppSnackbarProps{
    openSnackbar:boolean,
    onClose:()=>void;
    icon:React.ElementType,
    backgroundcolor:string,
    messageSnackBar:string
}


 export default function NotificationAppSnackbar  ({openSnackbar,icon:IconComponent,onClose,backgroundcolor,messageSnackBar}:NotificationAppSnackbarProps) {
  
      function SlideTransition(props: SlideProps) {
      return <Slide {...props} direction="right" />;
    }

    return (
    <>
    <Snackbar
        open={openSnackbar}
        autoHideDuration={5000}
        onClose={onClose}
        sx={{color:'white'}}
        // slots={{
        //   transition:SlideTransition
        // }}
        message={
          <Box display="flex" alignItems="center" gap={1}>
             <IconComponent fontSize="small"/>{messageSnackBar}
          </Box>
        }
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
        slotProps={{
          content:{ sx: {
            backgroundColor:backgroundcolor,
          },}
        }}
      />
    </>
  )
};