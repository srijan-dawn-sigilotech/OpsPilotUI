// import React from 'react'
import { Routers } from "./router/Routers";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./utils/queryClient";
import { useAuthStore } from "./store/AuthStore";
import AppLoader from "./components/AppLoader/AppLoader";
import NotificationDrawer from "./components/Header/NotificationDrawer";

function OpsPilot() {
  const isHydrated = useAuthStore((state) => state._hasHydrated);
  if (!isHydrated) {
    return <AppLoader />;
  }
  

  return (
    <QueryClientProvider client={queryClient}>
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <Routers />
      </LocalizationProvider>
    </QueryClientProvider>

  );
}

export default OpsPilot;
