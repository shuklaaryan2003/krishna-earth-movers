import { createTheme } from "@mui/material/styles";

export const getTheme = (mode) =>
  createTheme({
    palette: {
      mode,
      primary: { main: "#FFA500" },
      secondary: { main: "#FF8C00" },
      background: { default: mode === "dark" ? "#121212" : "#f8f9fa" },
      text: { primary: mode === "dark" ? "#ffffff" : "#121212" },
    },
    typography: {
      fontFamily: "Poppins, Roboto, sans-serif",
    },
  });


