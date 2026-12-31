"use client";
import { useEffect, useState } from "react";
import { Box, Typography } from "@mui/material";

/**
 * PageLoader
 * Full-screen intro animation that plays once on first load,
 * then slides up to reveal the page underneath.
 *
 * Props:
 *   name?: string     — initials or short name to display (default "YN")
 *   duration?: number — total loader visible time in ms (default 2000)
 *
 * Usage:
 *   // In your root layout or page — renders once then unmounts
 *   <PageLoader name="YN" />
 */
export default function PageLoader({ name = "HELLO", duration = 2000 }) {
  const [phase, setPhase] = useState("in"); // "in" | "hold" | "out" | "done"

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("hold"), 400);
    const t2 = setTimeout(() => setPhase("out"), duration - 500);
    const t3 = setTimeout(() => setPhase("done"), duration + 200);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [duration]);

  if (phase === "done") return null;

  return (
    <Box
      sx={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        bgcolor: "#0a0a0f",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        gap: 3,
        transform: phase === "out" ? "translateY(-100%)" : "translateY(0)",
        transition: "transform 0.7s cubic-bezier(0.76,0,0.24,1)",
      }}
    >
      {/* Logo mark */}
      <Typography
        variant="h1"
        sx={{
          fontSize: "clamp(3rem, 10vw, 6rem)",
          fontWeight: 500,
          letterSpacing: "-3px",
          color: "#fff",
          opacity: phase === "in" ? 0 : 1,
          transform: phase === "in" ? "translateY(20px)" : "translateY(0)",
          transition: "opacity 0.5s ease 0.1s, transform 0.5s ease 0.1s",
        }}
      >
        {name.split("").map((char, i) => (
          <Box
            key={i}
            component="span"
            sx={{
              display: "inline-block",
              color: i === name.length - 1 ? "#a78bfa" : "#fff",
            }}
          >
            {char}
          </Box>
        ))}
        <Box component="span" sx={{ color: "#a78bfa" }}>.</Box>
      </Typography>

      {/* Progress bar */}
      <Box
        sx={{
          width: 120,
          height: 1,
          bgcolor: "rgba(255,255,255,0.1)",
          borderRadius: 1,
          overflow: "hidden",
          opacity: phase === "in" ? 0 : 1,
          transition: "opacity 0.3s ease 0.3s",
        }}
      >
        <Box
          sx={{
            height: "100%",
            bgcolor: "#a78bfa",
            borderRadius: 1,
            width: phase === "hold" || phase === "out" ? "100%" : "0%",
            transition: `width ${duration * 0.6}ms cubic-bezier(0.4,0,0.2,1) 0.2s`,
          }}
        />
      </Box>
    </Box>
  );
}
