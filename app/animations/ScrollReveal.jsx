"use client";
import { useEffect, useRef, useState } from "react";
import { Box } from "@mui/material";

/**
 * ScrollReveal
 * Wraps any children and animates them in when they enter the viewport.
 * No external deps — pure CSS transitions + Intersection Observer.
 *
 * Props:
 *   children        — any React nodes
 *   delay?: number  — stagger delay in ms (default 0)
 *   direction?      — "up" | "down" | "left" | "right" | "fade" (default "up")
 *   distance?       — translate distance in px (default 32)
 *   duration?       — transition duration in ms (default 600)
 *   threshold?      — 0–1, how much of the element must be visible (default 0.15)
 *
 * Usage:
 *   <ScrollReveal delay={100}>
 *     <MyCard />
 *   </ScrollReveal>
 *
 *   // Stagger a list:
 *   {items.map((item, i) => (
 *     <ScrollReveal key={i} delay={i * 80}>
 *       <Item data={item} />
 *     </ScrollReveal>
 *   ))}
 */
export default function ScrollReveal({
  children,
  delay = 0,
  direction = "up",
  distance = 32,
  duration = 600,
  threshold = 0.15,
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  const transforms = {
    up: `translateY(${distance}px)`,
    down: `translateY(-${distance}px)`,
    left: `translateX(${distance}px)`,
    right: `translateX(-${distance}px)`,
    fade: "none",
  };

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return (
    <Box
      ref={ref}
      sx={{
        opacity: visible ? 1 : 0,
        transform: visible ? "none" : transforms[direction] || transforms.up,
        transition: `opacity ${duration}ms ease ${delay}ms, transform ${duration}ms cubic-bezier(0.22,1,0.36,1) ${delay}ms`,
        willChange: "opacity, transform",
      }}
    >
      {children}
    </Box>
  );
}
