"use client";
import { IconButton, Tooltip, Box } from "@mui/material";
import LightModeIcon from "@mui/icons-material/LightMode";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import { useColorMode } from "../theme";

/**
 * ThemeToggleButton
 * Drop this anywhere — Navbar, header, floating corner.
 * Reads and toggles the global mode via useColorMode().
 *
 * Usage:
 *   <ThemeToggleButton />
 */
export default function ThemeToggleButton() {
  const { mode, toggleColorMode } = useColorMode();
  const isDark = mode === "dark";

  return (
    <Tooltip title={isDark ? "Switch to light mode" : "Switch to dark mode"}>
      <IconButton
        onClick={toggleColorMode}
        size="small"
        sx={{
          position: "relative",
          width: 36,
          height: 36,
          border: "1px solid",
          borderColor: "divider",
          borderRadius: 2,
          color: "text.secondary",
          overflow: "hidden",
          transition: "border-color 0.2s, color 0.2s",
          "&:hover": {
            borderColor: "primary.main",
            color: "primary.main",
            bgcolor: "rgba(124,58,237,0.08)",
          },
        }}
      >
        {/* Sun icon slides in from below in dark mode */}
        <Box
          sx={{
            position: "absolute",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transform: isDark ? "translateY(0)" : "translateY(-110%)",
            transition: "transform 0.3s cubic-bezier(0.34,1.56,0.64,1)",
          }}
        >
          <LightModeIcon sx={{ fontSize: 18 }} />
        </Box>

        {/* Moon icon slides in from above in light mode */}
        <Box
          sx={{
            position: "absolute",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transform: isDark ? "translateY(110%)" : "translateY(0)",
            transition: "transform 0.3s cubic-bezier(0.34,1.56,0.64,1)",
          }}
        >
          <DarkModeIcon sx={{ fontSize: 18 }} />
        </Box>
      </IconButton>
    </Tooltip>
  );
}
