"use client";
import { Box, Container, Typography, Button, Chip, Stack } from "@mui/material";
import DownloadIcon from "@mui/icons-material/Download";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import TypewriterText from "./TypewriterText";
import ScrollReveal from "./ScrollReveal";
import CountUp from "./CountUp";
import AnimatedName from "./AnimatedName";

export default function AnimatedHero() {
  return (
    <Box
      id="about"
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        pt: 10,
        pb: 6,
        position: "relative",
        zIndex: 2,
        // Keep your original radial gradient
        background:
          "radial-gradient(ellipse at 20% 50%, rgba(124,58,237,0.08) 0%, transparent 60%)",
      }}
    >
      <Container>
        <AnimatedName />
        {/* ── Headline with typewriter on second line ─────────────── */}
        <ScrollReveal delay={100} direction="up">
          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: "1.5rem", sm: "1.5rem", md: "1.5rem" },
              fontWeight: 500,
              lineHeight: 1.15,
              letterSpacing: "-2px",
              mb: 3,
              color: "text.primary",
            }}
          >
            {/* Static first line */}
            Full Stack Engineer {/* Typewriter cycles through your strengths */}
            <Box component="span" display="block" mt={0.5} sx={{ ml: 0.5 }}>
              <TypewriterText
                words={[
                  "building scalable apps",
                  "crafting modern UIs",
                  "engineering robust APIs",
                  "integrating AI solutions",
                ]}
                variant="h1"
                color="text.primary"
              />
            </Box>
            {/* Static third line */}
            <Box
              component="span"
              display="block"
              sx={{ color: "text.primary" }}
            >
              {" "}
              with modern technologies.
            </Box>
          </Typography>
        </ScrollReveal>
        {/* ── Subtitle ────────────────────────────────────────────── */}
        <ScrollReveal delay={200} direction="up">
          <Typography
            variant="body1"
            sx={{
              color: "text.secondary",
              fontSize: "1.3rem",
              lineHeight: 1.8,
              // maxWidth: 560,
              mb: 4,
            }}
          >
            AI-Enhanced Full Stack Engineer ( Next.js + Node.js / Spring Boot ) with 5+
            years of experience building scalable applications and leveraging AI
            to accelerate development and productivity.
          </Typography>
        </ScrollReveal>

        {/* ── CTA buttons ─────────────────────────────────────────── */}
        <ScrollReveal delay={300} direction="up">
          <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
            <Button
              variant="contained"
              endIcon={<ArrowForwardIcon />}
              onClick={() =>
                document
                  .getElementById("projects")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              sx={{
                borderRadius: 2,
                px: 3,
                py: 1.2,
                fontSize: "0.85rem",
                fontWeight: 500,
                bgcolor: "primary.main",
                "&:hover": { bgcolor: "primary.dark" },
              }}
            >
              View projects
            </Button>
            <Button
              variant="outlined"
              startIcon={<DownloadIcon />}
              component="a"
              href="/portfolio/karam_react_SpringBoot_resume.pdf"
              download="karam_react_SpringBoot_resume.pdf"
              sx={{
                borderRadius: 2,
                px: 3,
                py: 1.2,
                fontSize: "0.85rem",
                color: "text.primary",
                borderColor: "divider",
                "&:hover": {
                  borderColor: "primary.main",
                  color: "primary.main",
                  bgcolor: "transparent",
                },
              }}
            >
              Download CV
            </Button>
          </Stack>
        </ScrollReveal>

        {/* ── Animated stats row ──────────────────────────────────── */}
        <ScrollReveal delay={400} direction="up">
          <Stack direction="row" spacing={4} style={{ marginTop: "10px" }}>
            {[
              { end: 5, suffix: "+", label: "Years experience" },
              { end: 7, suffix: "+", label: "Projects shipped" },
              { end: 5, suffix: "+", label: "Technologies" },
            ].map(({ end, suffix, label }, i) => (
              <Box key={label}>
                {/* CountUp replaces the static "5+", "20+", "10+" */}
                <CountUp end={end} suffix={suffix} variant="h5" />
                <Typography
                  variant="caption"
                  color="text.secondary"
                  fontSize="0.75rem"
                  display="block"
                >
                  {label}
                </Typography>
              </Box>
            ))}
          </Stack>
        </ScrollReveal>
      </Container>
    </Box>
  );
}
