"use client";
/**
 * USAGE EXAMPLE — how to plug all animation components into your portfolio
 * Replace your app/page.jsx (or pages/index.jsx) with this pattern.
 */
import { Box } from "@mui/material";
import {
  PageLoader,
  ParticleBackground,
  AuroraBackground,
  CursorGlow,
  MarqueeSlider,
  TypewriterText,
  ScrollReveal,
  CountUp,
  TiltCard,
} from "./components/animations";

// Your existing section components
import Navbar     from "./components/portfolio/Navbar";
import Hero       from "./components/portfolio/Hero";
import Skills     from "./components/portfolio/Skills";
import Projects   from "./components/portfolio/Projects";
import Experience from "./components/portfolio/Experience";
import Contact    from "./components/portfolio/Contact";

// ─── Minimal wired-up Hero showing TypewriterText ────────────────────────────
import { Container, Typography, Button, Stack, Chip } from "@mui/material";

function AnimatedHero() {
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
      }}
    >
      <Container maxWidth="md">
        <ScrollReveal delay={0}>
          <Chip
            label="Open to opportunities"
            size="small"
            sx={{
              mb: 3,
              bgcolor: "rgba(124,58,237,0.1)",
              color: "primary.main",
              border: "1px solid rgba(124,58,237,0.3)",
              fontSize: "0.72rem",
            }}
          />
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: "2.5rem", sm: "3.5rem", md: "4.5rem" },
              fontWeight: 500,
              lineHeight: 1.15,
              letterSpacing: "-2px",
              color: "text.primary",
              mb: 1,
            }}
          >
            Hi, I'm a{" "}
            {/* ← Typewriter cycles through your roles */}
            <TypewriterText
              words={[
                "Frontend Developer",
                "React Engineer",
                "Next.js Expert",
                "UI Craftsman",
              ]}
              variant="h1"
            />
          </Typography>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <Typography
            variant="body1"
            sx={{ color: "text.secondary", maxWidth: 520, lineHeight: 1.8, mb: 4 }}
          >
            5 years building clean, optimized interfaces with React, Next.js
            & TypeScript. Performance-first, accessibility-always.
          </Typography>
        </ScrollReveal>

        <ScrollReveal delay={300}>
          <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
            <Button variant="contained" sx={{ borderRadius: 2, px: 3 }}>
              View projects
            </Button>
            <Button variant="outlined" sx={{ borderRadius: 2, px: 3, color: "text.primary", borderColor: "divider" }}>
              Download CV
            </Button>
          </Stack>
        </ScrollReveal>

        {/* ← CountUp stats */}
        <ScrollReveal delay={400}>
          <Stack direction="row" spacing={4} mt={6}>
            <Box>
              <CountUp end={5} suffix="+" variant="h4" />
              <Typography variant="caption" color="text.secondary">Years exp.</Typography>
            </Box>
            <Box>
              <CountUp end={20} suffix="+" variant="h4" />
              <Typography variant="caption" color="text.secondary">Projects</Typography>
            </Box>
            <Box>
              <CountUp end={15} suffix="+" variant="h4" />
              <Typography variant="caption" color="text.secondary">Technologies</Typography>
            </Box>
          </Stack>
        </ScrollReveal>
      </Container>
    </Box>
  );
}

// ─── Root page ────────────────────────────────────────────────────────────────
export default function Page() {
  return (
    <>
      {/* 1. Page intro loader — plays once, then unmounts */}
      <PageLoader name="KS" duration={2200} />

      {/* 2. Fixed full-screen backgrounds (z-index 0) */}
      <AuroraBackground />
      <ParticleBackground />

      {/* 3. Cursor glow — follows mouse */}
      <CursorGlow />

      {/* 4. All page content sits above backgrounds (z-index 2+) */}
      <Box sx={{ position: "relative", zIndex: 2 }}>
        <Navbar />

        {/* Hero with TypewriterText + ScrollReveal + CountUp */}
        <AnimatedHero />

        {/* Skills section with MarqueeSlider replacing the chip grid */}
        <Box id="skills" sx={{ py: { xs: 6, md: 10 } }}>
          <Container maxWidth="md">
            <ScrollReveal>
              <Typography variant="overline" color="primary.main" letterSpacing={3}>
                Expertise
              </Typography>
              <Typography variant="h3" fontWeight={500} mt={0.5} mb={4} sx={{ fontSize: { xs: "1.8rem", md: "2.2rem" } }}>
                Skills & technologies
              </Typography>
            </ScrollReveal>
            {/* ← Infinite scrolling skill marquee */}
            <MarqueeSlider speed={28} />
          </Container>
        </Box>

        {/* Projects with TiltCard */}
        <Box id="projects" sx={{ py: { xs: 6, md: 10 } }}>
          <Container maxWidth="md">
            <ScrollReveal>
              <Typography variant="overline" color="primary.main" letterSpacing={3}>Work</Typography>
              <Typography variant="h3" fontWeight={500} mt={0.5} mb={4} sx={{ fontSize: { xs: "1.8rem", md: "2.2rem" } }}>
                Featured projects
              </Typography>
            </ScrollReveal>
            <Stack spacing={2}>
              {[
                {
                  title: "Analytics Dashboard",
                  desc: "Real-time data viz with Highcharts, Redux Toolkit & Core Web Vitals optimization.",
                  stack: ["Next.js", "TypeScript", "Highcharts"],
                },
                {
                  title: "E-Commerce PWA",
                  desc: "Offline-first progressive web app with GraphQL & containerised microservices.",
                  stack: ["React.js", "GraphQL", "Docker"],
                },
              ].map((p, i) => (
                <ScrollReveal key={p.title} delay={i * 100} direction="left">
                  {/* ← TiltCard wraps each project */}
                  <TiltCard>
                    <Box sx={{ p: 2.5 }}>
                      <Typography fontWeight={500} color="text.primary">{p.title}</Typography>
                      <Typography variant="body2" color="text.secondary" mt={1} fontSize="0.82rem">
                        {p.desc}
                      </Typography>
                      <Stack direction="row" spacing={0.75} mt={1.5} flexWrap="wrap">
                        {p.stack.map((t) => (
                          <Chip key={t} label={t} size="small" sx={{ height: 22, fontSize: "0.68rem", bgcolor: "rgba(124,58,237,0.1)", color: "primary.main", borderRadius: 1 }} />
                        ))}
                      </Stack>
                    </Box>
                  </TiltCard>
                </ScrollReveal>
              ))}
            </Stack>
          </Container>
        </Box>

        <ScrollReveal><Experience /></ScrollReveal>
        <ScrollReveal><Contact /></ScrollReveal>
      </Box>
    </>
  );
}
