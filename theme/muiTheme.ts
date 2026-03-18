import { createTheme } from "@mui/material/styles";

export const muiTheme = createTheme({
  typography: {
    fontFamily: "var(--font-sans)",
  },
  components: {
    MuiInputBase: {
      styleOverrides: {
        root: {
          fontFamily: "var(--font-sans)",
        },
        input: {
          fontFamily: "var(--font-sans)",
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          fontFamily: "var(--font-sans)",
        },
      },
    },
  },
});
