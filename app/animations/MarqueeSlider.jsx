"use client";
import { Box, Typography, useTheme } from "@mui/material";
import { useRef } from "react";

/**
 * MarqueeSlider
 * Two rows of skill tags scrolling in opposite directions, infinitely.
 * Pauses on hover. Mouse drag to scrub (optional).
 *
 * Props:
 *   row1: string[]  — first row items
 *   row2: string[]  — second row items (scrolls opposite direction)
 *   speed?: number  — seconds for one full loop (default 30)
 *
 * Usage:
 *   <MarqueeSlider row1={SKILLS_ROW1} row2={SKILLS_ROW2} />
 */

const SKILLS_ROW1 = [
  "Next.js", "React.js", "TypeScript", "Redux Toolkit", "Material UI",
  "Tailwind CSS", "Node.js", "GraphQL", "PostgreSQL", "Docker",
  "AWS", "React Native", "Highcharts", "PWA", "WCAG",
];

const SKILLS_ROW2 = [
  "JavaScript", "SCSS / Sass", "Zustand", "RxJS", "Context API",
  "Express.js", "MongoDB", "REST APIs", "GitHub Actions", "Microservices",
  "Core Web Vitals", "React Hooks", "RTK Query", "DOM Manipulation", "Storybook",
];

function MarqueeRow({ items, direction = "left", speed = 30 }) {
  const doubled = [...items, ...items]; // duplicate for seamless loop
  const dir = direction === "left" ? "marquee-left" : "marquee-right";
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  return (
    <Box
      sx={{
        overflow: "hidden",
        width: "100%",
        py: 1,
        maskImage:
          "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
        "&:hover .marquee-track": {
          animationPlayState: "paused",
        },
      }}
    >
      <Box
        className="marquee-track"
        sx={{
          display: "flex",
          width: "max-content",
          animation: `${dir} ${speed}s linear infinite`,
          "@keyframes marquee-left": {
            "0%": { transform: "translateX(0)" },
            "100%": { transform: "translateX(-50%)" },
          },
          "@keyframes marquee-right": {
            "0%": { transform: "translateX(-50%)" },
            "100%": { transform: "translateX(0)" },
          },
        }}
      >
        {doubled.map((item, i) => (
          <Box
            key={i}
            sx={{
              display: "inline-flex",
              alignItems: "center",
              mx: 1,
              px: 2,
              py: 0.75,
              borderRadius: 2,
              border: "1px solid",
              borderColor: "rgba(167,139,250,0.2)",
              bgcolor: "rgba(167,139,250,0.06)",
              whiteSpace: "nowrap",
              cursor: "default",
              transition: "all 0.2s",
              "&:hover": {
                borderColor: "rgba(167,139,250,0.5)",
                bgcolor: "rgba(167,139,250,0.14)",
                transform: "scale(1.05)",
              },
            }}
          >
            <Typography
              variant="caption"
              sx={{
                fontSize: "0.75rem",
                color:  isDark ? "rgba(232,232,240,0.7)" : "rgba(15,10,30,0.7)",
                fontWeight: 400,
                letterSpacing: 0.3,
              }}
            >
              {item}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
}

export default function MarqueeSlider({
  row1 = SKILLS_ROW1,
  row2 = SKILLS_ROW2,
  speed = 30,
}) {
  return (
    <Box sx={{ py: 2, overflow: "hidden" }}>
      <MarqueeRow items={row1} direction="left" speed={speed} />
      <MarqueeRow items={row2} direction="right" speed={speed * 1.3} />
    </Box>
  );
}
