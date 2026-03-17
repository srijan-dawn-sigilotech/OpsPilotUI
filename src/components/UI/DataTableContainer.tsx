import React from "react";
import {Typography, Paper } from "@mui/material";

interface DataTableContainerProps {
  title?: React.ReactNode;
  filters?: React.ReactNode;
  children: React.ReactNode;
  justifyContent?: string
}

const DataTableContainer: React.FC<DataTableContainerProps> = ({ title, filters, children }) => {
  return (
    <Paper sx={{ borderRadius: "10px", boxShadow: 0, width: "100%", mb: 1 }}>
      {(title || filters) && (
        <>
          <div className="flex items-center justify-between">
            {title && (
              <div>
                <Typography variant="h5" fontWeight='bold' sx={{ flexGrow: 1, marginLeft: 2, margin: 1}}>
                  {title}
                </Typography>
              </div>
            )}
            {filters && (
              <div className="flex justify-end flex-row flex-wrap gap-2 mt-2 pr-2">
                {filters}
              </div>
            )}
          </div>
        </>
      )}
      {children}
    </Paper >
  );
};

export default DataTableContainer;
