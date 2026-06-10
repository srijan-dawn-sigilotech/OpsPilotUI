import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#0077D4",
      light: "#3399e6",
      dark: "#005fa3",
      contrastText: "#ffffff",
    },
    background: {
      default: "#f5f5f5",
    },
  },
});

export default theme;
