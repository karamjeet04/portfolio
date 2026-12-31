"use client";
import { useState } from "react";
import {
  AppBar, Toolbar, Typography, Button, Box,
  IconButton, Drawer, List, ListItem, ListItemText,
  useScrollTrigger, useMediaQuery, useTheme,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import ThemeToggleButton from "./ThemeToggleButton";

const NAV_LINKS = ["About", "Skills", "Projects", "Experience", "Contact"];

export default function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const trigger = useScrollTrigger({ disableHysteresis: true, threshold: 20 });

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setDrawerOpen(false);
  };

  return (
    <>
      <AppBar
        position="fixed"
        elevation={trigger ? 2 : 0}
        sx={{
          bgcolor: trigger ? "background.paper" : "transparent",
          backdropFilter: "blur(10px)",
          borderBottom: trigger ? "1px solid" : "none",
          borderColor: "divider",
          transition: "all 0.3s ease",
        }}
      >
        <Toolbar sx={{ justifyContent: "center", px: { xs: 2, md: 4 } }}>
          {/* Logo */}
          <Typography
            variant="h6"
            fontWeight={600}
            letterSpacing={-0.5}
            sx={{ cursor: "pointer", color: "text.primary" }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            {/* <Box component="span" sx={{ color: "primary.main" }}>.</Box> */}
          </Typography>

          {isMobile ? (
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              {/* Toggle always visible on mobile too */}
              <ThemeToggleButton />
              <IconButton onClick={() => setDrawerOpen(true)} color="inherit">
                <MenuIcon />
              </IconButton>
            </Box>
          ) : (
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              {NAV_LINKS.map((link) => (
                <Button
                  key={link}
                  onClick={() => scrollTo(link)}
                  sx={{
                    color: "text.secondary",
                    fontSize: "1rem",
                    fontWeight: 400,
                    "&:hover": { color: "primary.main", bgcolor: "transparent" },
                  }}
                >
                  {link}
                </Button>
              ))}
              {/* ← Dark/light toggle */}
              <ThemeToggleButton />
            </Box>
          )}
        </Toolbar>
      </AppBar>

      <Drawer anchor="right" open={drawerOpen} onClose={() => setDrawerOpen(false)}>
        <Box sx={{ width: 220, pt: 4 }}>
          <List>
            {NAV_LINKS.map((link) => (
              <ListItem key={link} onClick={() => scrollTo(link)} sx={{ cursor: "pointer" }}>
                <ListItemText primary={link} />
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>
    </>
  );
}
