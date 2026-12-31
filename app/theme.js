"use client";
import { createContext, useContext, useState, useMemo } from "react";
import { createTheme, ThemeProvider as MuiThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";

// ─── 1. Context ───────────────────────────────────────────────────────────────
const ColorModeContext = createContext({
  mode: "dark",
  toggleColorMode: () => {},
});

export const useColorMode = () => useContext(ColorModeContext);

// ─── 2. Theme factory ─────────────────────────────────────────────────────────
function buildTheme(mode) {
  const isDark = mode === "dark";

  return createTheme({
    palette: {
      mode,
      primary: {
        // main:  "#f4faf9",
        main:  isDark ? "#e8e8f0" : "#0f0a1e",
        light: "#a78bfa",
        dark:  "#5b21b6",
      },
      background: {
        default: isDark ? "#252537" : "#ddeaf6",
        paper:   isDark ? "#111816" : "#ffffff",
      },
      text: {
        primary:   isDark ? "#e8e8f0"              : "#0f0a1e",
        secondary: isDark ? "rgba(232,232,240,0.55)" : "rgba(15,10,30,0.55)",
        disabled:  isDark ? "rgba(232,232,240,0.3)"  : "rgba(15,10,30,0.3)",
      },
      divider: isDark ? "rgba(255, 255, 255, 0.08)" : "rgba(0,0,0,0.08)",
    },
    typography: {
      fontFamily: '"Inter", "DM Sans", system-ui, sans-serif',
      h1: { fontWeight: 500, letterSpacing: "-2px" },
      h2: { fontWeight: 500, letterSpacing: "-1px" },
      h3: { fontWeight: 500, letterSpacing: "-0.5px" },
      overline: { letterSpacing: "3px", fontSize: "0.7rem" },
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: { textTransform: "none", borderRadius: 8 },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: { backgroundImage: "none" },
        },
      },
      MuiAppBar: {
        styleOverrides: {
          root: { backgroundImage: "none" },
        },
      },
    },
  });
}

// ─── 3. Provider — wrap your entire app with this ─────────────────────────────
export function ThemeProvider({ children }) {
  const [mode, setMode] = useState("dark");

  const toggleColorMode = () =>
    setMode((prev) => (prev === "dark" ? "light" : "dark"));

  const theme = useMemo(() => buildTheme(mode), [mode]);

  return (
    <ColorModeContext.Provider value={{ mode, toggleColorMode }}>
      <MuiThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </MuiThemeProvider>
    </ColorModeContext.Provider>
  );
}
