import { createTheme } from "@mui/material/styles";

export const COLORS = {
  primaryColor: "#2b7fff",
  secondaryColor: "#155dfc",
  white: "#ffffff",
};

export const theme = createTheme({
  palette: {
    primary: {
      main: COLORS.primaryColor,
    },
    secondary: {
      main: COLORS.secondaryColor,
    },
  },
});
