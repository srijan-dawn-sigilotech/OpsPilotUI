// import React from 'react'
import { Routers } from './router/Routers'
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from './utils/queryClient';


function OpsPilot() {
 
  return (
    <QueryClientProvider client={queryClient}>
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Routers/>
    </LocalizationProvider>
    </QueryClientProvider>
  )
}

export default OpsPilot