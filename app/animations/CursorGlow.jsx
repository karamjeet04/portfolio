"use client";
import { useEffect, useRef } from "react";
import { Box } from "@mui/material";

/**
 * CursorGlow
 * A soft glowing orb that follows the mouse cursor with spring physics.
 * Adds a subtle magnetic pull feel to the whole page.
 *
 * Usage: Place once inside your root layout/page, outside all content.
 *   <CursorGlow />
 */
export default function CursorGlow() {
  const glowRef = useRef(null);
  const dotRef = useRef(null);
  const pos = useRef({ x: 0, y: 0 });
  const target = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e) => {
      target.current = { x: e.clientX, y: e.clientY };
      // Dot follows instantly
      if (dotRef.current) {
        dotRef.current.style.left = e.clientX + "px";
        dotRef.current.style.top = e.clientY + "px";
      }
    };
    window.addEventListener("mousemove", onMove);

    let rafId;
    const animate = () => {
      // Smooth lerp for glow orb
      pos.current.x += (target.current.x - pos.current.x) * 0.07;
      pos.current.y += (target.current.y - pos.current.y) * 0.07;
      if (glowRef.current) {
        glowRef.current.style.left = pos.current.x + "px";
        glowRef.current.style.top = pos.current.y + "px";
      }
      rafId = requestAnimationFrame(animate);
    };
    animate();

    // Scale dot on hover over links/buttons
    const onEnter = () => {
      if (dotRef.current) dotRef.current.style.transform = "translate(-50%,-50%) scale(3)";
    };
    const onLeave = () => {
      if (dotRef.current) dotRef.current.style.transform = "translate(-50%,-50%) scale(1)";
    };
    document.querySelectorAll("a, button, [role=button]").forEach((el) => {
      el.addEventListener("mouseenter", onEnter);
      el.addEventListener("mouseleave", onLeave);
    });

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      {/* Large soft orb — lags behind */}
      <Box
        ref={glowRef}
        sx={{
          position: "fixed",
          pointerEvents: "none",
          zIndex: 1,
          width: 400,
          height: 400,
          borderRadius: "50%",
          transform: "translate(-50%, -50%)",
          background:
            "radial-gradient(circle, rgba(124,58,237,0.12) 0%, transparent 70%)",
          transition: "opacity 0.3s",
        }}
      />
      {/* Small precise dot — instant */}
      <Box
        ref={dotRef}
        sx={{
          position: "fixed",
          pointerEvents: "none",
          zIndex: 9999,
          width: 6,
          height: 6,
          borderRadius: "50%",
          background: "#a78bfa",
          transform: "translate(-50%, -50%)",
          transition: "transform 0.15s ease, background 0.2s",
          mixBlendMode: "screen",
        }}
      />
    </>
  );
}
