import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  palette: {
    primary: { main: "#1d5c63" },
    secondary: { main: "#b4532a" },
    background: { default: "#f2f5f4" },
  },
  shape: { borderRadius: 8 },
  typography: {
    fontFamily: "system-ui, -apple-system, 'Segoe UI', sans-serif",
    h1: { fontSize: "1.6rem", fontWeight: 700 },
    h2: { fontSize: "1.05rem", fontWeight: 650 },
    button: { textTransform: "none", fontWeight: 600 },
  },
  components: {
    MuiPaper: { defaultProps: { variant: "outlined" } },
    MuiAppBar: { defaultProps: { variant: "elevation" } },
    MuiDialog: { defaultProps: { slotProps: { paper: { variant: "elevation" } } } },
  },
});
