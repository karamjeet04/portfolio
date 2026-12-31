"use client";
import { Box } from "@mui/material";

/**
 * AuroraBackground
 * Animated gradient blobs that drift slowly — gives the deep-space / aurora feel
 * seen on premium dev portfolios.
 *
 * Usage:
 *   <AuroraBackground />
 *   Place as a fixed backdrop (zIndex 0) behind your page content.
 *
 * Works alongside ParticleBackground — use one or both.
 */
export default function AuroraBackground() {
const blobs = [
  {
    color: "rgba(34,197,94,0.18)", // green
    size: 700,
    top: "5%",
    left: "10%",
    duration: "18s",
    delay: "0s",
  },
  {
    color: "rgba(74,222,128,0.14)", // light green
    size: 600,
    top: "40%",
    left: "60%",
    duration: "24s",
    delay: "-6s",
  },
  {
    color: "rgba(134,239,172,0.12)", // soft mint
    size: 500,
    top: "70%",
    left: "20%",
    duration: "20s",
    delay: "-10s",
  },
  {
    color: "rgba(187,247,208,0.10)", // pale green
    size: 400,
    top: "20%",
    left: "75%",
    duration: "26s",
    delay: "-3s",
  },
];

  return (
    <Box
      sx={{
        position: "fixed",
        inset: 0,
        overflow: "hidden",
        pointerEvents: "none",
        zIndex: 0,
        "@keyframes drift": {
          "0%":   { transform: "translate(0px, 0px) scale(1)" },
          "33%":  { transform: "translate(40px, -30px) scale(1.05)" },
          "66%":  { transform: "translate(-20px, 20px) scale(0.97)" },
          "100%": { transform: "translate(0px, 0px) scale(1)" },
        },
      }}
    >
      {blobs.map((blob, i) => (
        <Box
          key={i}
          sx={{
            position: "absolute",
            top: blob.top,
            left: blob.left,
            width: blob.size,
            height: blob.size,
            borderRadius: "50%",
            background: `radial-gradient(circle, ${blob.color} 0%, transparent 70%)`,
            animation: `drift ${blob.duration} ease-in-out infinite`,
            animationDelay: blob.delay,
            filter: "blur(40px)",
            willChange: "transform",
          }}
        />
      ))}
    </Box>
  );
}
