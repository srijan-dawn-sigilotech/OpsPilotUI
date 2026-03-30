// import React from 'react'
import { Routers } from './router/Routers'
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';


function OpsPilot() {
 
  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Routers/>
    </LocalizationProvider>
  )
}

export default OpsPilot