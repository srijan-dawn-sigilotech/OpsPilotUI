import { createTheme } from "@mui/material/styles";

declare module "@mui/material/styles" {
  interface Palette {
    runbookStatuses: {
      active: { main: string; bg: string };
      upcoming: { main: string; bg: string };
      draft: { main: string; bg: string };
      ready: { main: string; bg: string };
      completed: { main: string; bg: string };
      simulate:{main:string; bg:string};
      approve:{main:string; bg:string};
      reject:{main:string; bg:string};
      aiTextColor:{main:string;bg:string};
      aiTheme:{main:string;bg:string};
      done:{main:string;bg:string};
      blocked:{main:string;bg:string};
      inProgress:{main:string;bg:string};
    };
  }
  interface PaletteOptions {
    runbookStatuses?: {
      active?: { main?: string; bg?: string };
      upcoming?: { main?: string; bg?: string };
      draft?: { main?: string; bg?: string };
      ready?: { main?: string; bg?: string };
      completed?: { main?: string; bg?: string };
      simulate:{main:string; bg:string};
      approve:{main:string; bg:string};
      reject:{main:string; bg:string};
      aiTextColor:{main:string;bg:string};
      aiTheme:{main:string;bg:string};
      done:{main:string;bg:string};
      blocked:{main:string;bg:string};
      inProgress:{main:string;bg:string};
    };
  }
}
const theme = createTheme({
  palette: {
    primary: {
      main: "#0077D4",
      light: "#3399e6",
      100:"#b0caddfc",
      dark: "#005fa3",
      contrastText: "#ffffff",
    },
    secondary:{
      main:"#605E5C",
      light:"#F3F2F1",
      100:"#e6e6e6",
      contrastText:"#e0e0e1",
      dark:"#323130"
    },
    background: {
      default: "#f5f5f5",
    },
  
    runbookStatuses: {
      active: { main: "#00A152", bg: "#DBFCE7" },
      upcoming: { main: "#C2561A", bg: "#FFF0E6" },
      draft: { main: "#954535", bg: "#FEF9C2" },
      ready: { main: "#2F5CCB", bg: "#E8F0FF" },
      completed: { main: "#5d5b5b", bg: "#d6d6d6" },
      simulate:{ main:"#884902f7", bg:"#f7b2027d" },
      approve:{main:"#1B5E20", bg:"#DBFCE7"},
      reject:{main:"#D32F2F", bg:"#FDECEA"},
      done:{main:"#016535", bg:"#95dfaf"},
      aiTextColor:{main:"#44015b ",bg:"#F5F3FF "},
      aiTheme:{main:"#4F46E5",bg:"#7C3AED"},
      blocked: { main: "#B71C1C", bg: "#FDECEA" },
      inProgress: { main: "#1B5E20", bg: "#E8F5E9" },
    },
  },
  typography:{
    h5: {
      fontWeight: 600,
      fontSize: "1.1rem",
      "@media (min-width:900px)": {
        fontSize: "1.3rem",
      },
      "@media (min-width:1200px)": {
        fontSize: "1.8rem",
      },
    },
    body1: {
      fontSize: "0.875rem",
      "@media (min-width:360px)": {
        fontSize: "0.85rem",
      },
      "@media (min-width:720px)": {
        fontSize: "0.85rem",
      },
      "@media (min-width:900px)": {
        fontSize: "0.85rem",
      },
       "@media (min-width:1050px)": {
    fontSize: "0.925rem",
  },
      "@media (min-width:1200px)": {
        fontSize: "1rem",
      },
    },
    body2: {
      fontSize: "0.875rem",
      fontWeight: 600,
       
      "@media (min-width:360px)": {
        fontSize: "0.95rem",
      },
      "@media (min-width:720px)": {
        fontSize: "0.95rem",
      },
      "@media (min-width:900px)": {
        fontSize: "0.85rem",
      },
       "@media (min-width:1050px)": {
    fontSize: "1rem",
  },
      "@media (min-width:1200px)": {
        fontSize: "1rem",
      },
    },
  }
});

export default theme;
