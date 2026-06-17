import React from "react";
import { Typography, Paper, Box } from "@mui/material";

interface DataTableContainerProps {
  title?: React.ReactNode;
  filters?: React.ReactNode;
  children: React.ReactNode;
  justifyContent?: string
}

const DataTableContainer: React.FC<DataTableContainerProps> = ({ title, filters, children }) => {
  return (
    <Box sx={{width:{xs:'90%',sm:'94%',lg:'100%'}, paddingLeft:{xs:1,md:0},paddingRight:{xs:3,md:0},border:0}}>
    <Paper sx={{ borderRadius: "10px", boxShadow: 0, width: "100%", mb: 1, border:0 }}>
      {(title || filters) && (
        <div className="flex items-center justify-between">
          {title && (
            <Typography variant="h5" fontWeight='bold' sx={{ flexGrow: 1, marginLeft: 2, margin: 1}}>
              {title}
            </Typography>
          )}
          {filters && (
            <div className="flex justify-end flex-row flex-wrap gap-2 mt-2 pr-2">
              {filters}
            </div>
          )}
        </div>
      )}
      {children}
    </Paper >
    </Box>
  );
};

export default DataTableContainer;
