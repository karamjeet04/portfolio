"use client";
import { useEffect, useState } from "react";
import { Typography, Box } from "@mui/material";

/**
 * TypewriterText
 * Cycles through an array of strings with a typewriter effect.
 * Includes blinking cursor and smooth erase-then-type transitions.
 *
 * Props:
 *   words: string[]       — array of strings to cycle through
 *   typingSpeed?: number  — ms per character while typing (default 80)
 *   erasingSpeed?: number — ms per character while erasing (default 45)
 *   pauseTime?: number    — ms to pause at full word (default 1800)
 *   variant?: string      — MUI Typography variant (default "h2")
 *   color?: string        — text color (default primary.main)
 *
 * Usage:
 *   <TypewriterText words={["Frontend Developer", "React Engineer", "UI Craftsman"]} />
 */
export default function TypewriterText({
  words = ["Frontend Developer", "React Engineer", "UI Craftsman", "Next.js Expert"],
  typingSpeed = 80,
  erasingSpeed = 45,
  pauseTime = 1800,
  variant = "h2",
  color = "#a78bfa",
}) {
  const [displayText, setDisplayText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [phase, setPhase] = useState("typing"); // "typing" | "pausing" | "erasing"
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    let timeout;
    const current = words[wordIndex];

    if (phase === "typing") {
      if (charIndex < current.length) {
        timeout = setTimeout(() => {
          setDisplayText(current.slice(0, charIndex + 1));
          setCharIndex((c) => c + 1);
        }, typingSpeed);
      } else {
        timeout = setTimeout(() => setPhase("pausing"), pauseTime);
      }
    } else if (phase === "pausing") {
      timeout = setTimeout(() => setPhase("erasing"), 200);
    } else if (phase === "erasing") {
      if (charIndex > 0) {
        timeout = setTimeout(() => {
          setDisplayText(current.slice(0, charIndex - 1));
          setCharIndex((c) => c - 1);
        }, erasingSpeed);
      } else {
        setWordIndex((i) => (i + 1) % words.length);
        setPhase("typing");
      }
    }

    return () => clearTimeout(timeout);
  }, [phase, charIndex, wordIndex, words, typingSpeed, erasingSpeed, pauseTime]);

  return (
    <Box sx={{ display: "inline-flex", alignItems: "baseline" }}>
      <Typography
        variant={variant}
        component="span"
        sx={{
          color,
          fontWeight: 500,
          letterSpacing: "-1px",
          fontSize: "inherit",
          textDecoration: "underline"
        }}
      >
        {displayText}
      </Typography>
      {/* Blinking cursor */}
      <Box
        component="span"
        sx={{
          display: "inline-block",
          width: "2px",
          height: "0.9em",
          bgcolor: color,
          ml: "3px",
          verticalAlign: "middle",
          animation: "blink 1s step-end infinite",
          "@keyframes blink": {
            "0%, 100%": { opacity: 1 },
            "50%": { opacity: 0 },
          },
        }}
      />
    </Box>
  );
}
