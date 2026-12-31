"use client";
import { useRef } from "react";
import { Box, Card } from "@mui/material";

/**
 * TiltCard
 * A card that tilts toward the cursor on hover with a dynamic
 * gradient glare effect — the classic "magic card" interaction.
 *
 * Props:
 *   children        — card content
 *   maxTilt?        — max tilt degrees (default 12)
 *   glareColor?     — glare highlight color (default purple)
 *   sx?             — extra MUI sx styles on the Card
 *
 * Usage:
 *   <TiltCard>
 *     <CardContent>...</CardContent>
 *   </TiltCard>
 */
export default function TiltCard({
  children,
  maxTilt = 12,
  glareColor = "rgba(167,139,250,0.18)",
  sx = {},
}) {
  const cardRef = useRef(null);
  const glareRef = useRef(null);

  const onMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;
    const rotX = (-dy / (rect.height / 2)) * maxTilt;
    const rotY = (dx / (rect.width / 2)) * maxTilt;
    card.style.transform = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(1.02)`;

    // Move glare
    if (glareRef.current) {
      const px = ((e.clientX - rect.left) / rect.width) * 100;
      const py = ((e.clientY - rect.top) / rect.height) * 100;
      glareRef.current.style.background = `radial-gradient(circle at ${px}% ${py}%, ${glareColor}, transparent 65%)`;
    }
  };

  const onMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = "perspective(800px) rotateX(0deg) rotateY(0deg) scale(1)";
    if (glareRef.current) glareRef.current.style.background = "transparent";
  };

  return (
    <Card
      ref={cardRef}
      variant="outlined"
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      sx={{
        position: "relative",
        overflow: "hidden",
        transition: "transform 0.1s ease, box-shadow 0.3s ease",
        transformStyle: "preserve-3d",
        bgcolor: "background.paper",
        borderColor: "divider",
        borderRadius: 3,
        cursor: "default",
        "&:hover": {
          borderColor: "rgba(124,58,237,0.5)",
          boxShadow: "0 0 30px rgba(124,58,237,0.15)",
        },
        ...sx,
      }}
    >
      {/* Glare overlay */}
      <Box
        ref={glareRef}
        sx={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          zIndex: 1,
          borderRadius: "inherit",
          transition: "background 0.05s",
        }}
      />
      {/* Card content sits above glare */}
      <Box sx={{ position: "relative", zIndex: 2 }}>
        {children}
      </Box>
    </Card>
  );
}
