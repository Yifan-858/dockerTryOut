import { createTheme } from "@mui/material";

// declare module "@mui/material/styles" {
//   interface Theme {
//     isJobseeker: boolean;
//     isTalentseeker: boolean;
//     customPalette: {
//       lightBlue: string;
//     };
//   }
//   // allow configuration using `createTheme`
//   interface ThemeOptions {
//     isJobseeker: boolean;
//     isTalentseeker: boolean;
//     customPalette: Record<string, string>;
//   }
// }

const theme = createTheme({
  palette: {
    text: {
      primary: "#723557",
    },
    primary: {
      main: "#FBBC12",
    },
    secondary: {
      main: "#FBBBEA",
    },
  },
  typography: {
    body1: {
      fontSize: "0.9375rem",
      lineHeight: "1.25rem",
      letterSpacing: "-0.01875rem",
    },
    h1: {
      lineHeight: "3.125rem",
      fontSize: "3.125rem",
      "@media (min-width: 900px)": {
        fontSize: "6.875rem",
        lineHeight: "7.5rem",
      },
      fontWeight: 500,
    },
    h2: {
      lineHeight: "1.2",
      fontSize: "2.5rem",
      "@media (min-width: 900px)": {
        fontSize: "5.625rem",
      },
      fontWeight: 500,
    },
    fontFamily: ["Noto Sans", "sans-serif"].join(","),
  },
});

export default theme;
