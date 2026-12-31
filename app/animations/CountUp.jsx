"use client";
import { useEffect, useRef, useState } from "react";
import { Typography } from "@mui/material";

/**
 * CountUp
 * Animates a number from 0 to `end` when it enters the viewport.
 *
 * Props:
 *   end: number         — target number
 *   suffix?: string     — e.g. "+" or "%" (default "")
 *   prefix?: string     — e.g. "$" (default "")
 *   duration?: number   — animation duration ms (default 1800)
 *   variant?: string    — MUI Typography variant (default "h4")
 *
 * Usage:
 *   <CountUp end={50} suffix="+" />
 *   <CountUp end={99} suffix="%" prefix="" />
 */
export default function CountUp({
  end,
  suffix = "",
  prefix = "",
  duration = 1800,
  variant = "h4",
}) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setStarted(true); observer.disconnect(); } },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    let startTime;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * end));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [started, end, duration]);

  return (
    <Typography
      ref={ref}
      variant={variant}
      sx={{ fontWeight: 600, color: "primary.main", letterSpacing: "-1px" }}
    >
      {prefix}{count}{suffix}
    </Typography>
  );
}
