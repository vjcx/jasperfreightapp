import React from "react";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import { green, yellow } from "@mui/material/colors";
import { BrowserRouter as Router } from "react-router-dom";
import AppShell from "./AppShell";

const theme = createTheme({
  palette: {
    primary: green,
    secondary: yellow
  }
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <Router>
        <AppShell />
      </Router>
    </ThemeProvider>
  );
}

export default App;
