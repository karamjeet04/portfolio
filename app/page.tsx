"use client";
import Navbar from "./components/Navbar";
import SkillCardSection from "./components/SkillCardSection";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import CreativeWork from "./components/CreativeWork";
import PageLoader from "./animations/PageLoader";
import AuroraBackground from "./animations/AuroraBackground";
import ParticleBackground from "./animations/ParticleBackground";
import CursorGlow from "./animations/CursorGlow";
// import AnimatedHero from "./components/AnimatedHero";
import MarqueeSlider from "./animations/MarqueeSlider";
import TiltCard from "./animations/TiltCard";
import ScrollReveal from "./animations/ScrollReveal";
import AnimatedHero from "./animations/AnimatedHero";
import { Box, Container, Typography, Stack, Chip } from "@mui/material";
import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    window.history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
  }, []);
  return (
    <>
      {/* <Navbar />
      <Hero />
      <Skills />
      <Projects />
      <Experience />
      <Contact /> */}
      <>
        {/* 1. Page intro loader — plays once, then unmounts */}
        <PageLoader name="React" duration={2200} />

        {/* 2. Fixed full-screen backgrounds (z-index 0) */}
        <AuroraBackground />
        {/* <ParticleBackground /> */}

        {/* 3. Cursor glow — follows mouse */}
        {/* <CursorGlow /> */}

        {/* 4. All page content sits above backgrounds (z-index 2+) */}
        <Box sx={{ position: "relative", zIndex: 2 }}>
          <Navbar />

          {/* Hero with TypewriterText + ScrollReveal + CountUp */}
          <AnimatedHero />

          {/* Skills section with MarqueeSlider replacing the chip grid */}
          <Box id="skills" sx={{ py: { xs: 6, md: 10 } }}>
            <Container
              style={{
                marginTop: "0px",
                paddingTop: "0px",
              }}
            >
              {/* <ScrollReveal> */}
              <Typography variant="overline" color="primary.main">
                Expertise
              </Typography>
              <Typography
                variant="h3"
                sx={{
                  fontWeight: 500,
                  mt: 0.5,
                  mb: 4,
                  fontSize: {
                    xs: "1.8rem",
                    md: "2.2rem",
                  },
                }}
              >
                Skills & technologies
              </Typography>
              {/* </ScrollReveal> */}
              {/* ← Infinite scrolling skill marquee */}
              <MarqueeSlider speed={28} />
              <SkillCardSection />
            </Container>
          </Box>

          {/* Projects with TiltCard */}
          <Box id="projects" sx={{ py: { xs: 6, md: 10 } }}>
            <Container>
              <ScrollReveal>
                <Typography
                  variant="overline"
                  sx={{
                    color: "primary.main",
                    letterSpacing: 3,
                  }}
                >
                  Work
                </Typography>

                <Typography
                  variant="h3"
                  sx={{
                    fontWeight: 500,
                    mt: 0.5,
                    mb: "20px",
                    fontSize: {
                      xs: "1.8rem",
                      md: "2.2rem",
                    },
                  }}
                >
                  Featured projects
                </Typography>
              </ScrollReveal>
              <Stack spacing={2}>
                {[
                  {
                    title: "E-Commerce",
                    desc: "Shop, Finance, Pickup or Deliver Your Boat web app with GraphQL & containerised microservices.",
                    stack: ["React.js", "GraphQL", "Docker"],
                    link: "https://boatzon.com/",
                  },
                  {
                    title: "Analytics Dashboard",
                    desc: "Real-time data viz with Highcharts, Redux Toolkit & Core Web Vitals optimization.",
                    stack: ["Next.js", "TypeScript", "Highcharts"],
                    link: "https://diggrowth.com/",
                  },
                ].map((p, i) => (
                  <ScrollReveal key={p.title} delay={i * 100} direction="left">
                    {/* ← TiltCard wraps each project */}
                    <TiltCard>
                      <Box
                        onClick={() => window.open(p.link, "_blank")}
                        sx={{ cursor: "pointer", p: 2.5 }}
                      >
                        <Typography
                          sx={{
                            fontWeight: 500,
                            color: "text.primary",
                          }}
                        >
                          {p.title}
                        </Typography>

                        <Typography
                          variant="body2"
                          sx={{
                            color: "text.secondary",
                            mt: 1,
                            fontSize: "0.82rem",
                          }}
                        >
                          {p.desc}
                        </Typography>

                        <Stack
                          direction="row"
                          spacing={0.75}
                          sx={{
                            mt: 1.5,
                            cursor: "pointer",
                          }}
                        >
                          {p.stack.map((t) => (
                            <Chip
                              key={t}
                              label={t}
                              size="small"
                              sx={{
                                height: 22,
                                fontSize: "0.68rem",
                                bgcolor: "rgba(124,58,237,0.1)",
                                color: "primary.main",
                                borderRadius: 1,
                              }}
                            />
                          ))}
                        </Stack>
                      </Box>
                    </TiltCard>
                  </ScrollReveal>
                ))}
              </Stack>
            </Container>
          </Box>
          <CreativeWork />
          <ScrollReveal>
            <Experience />
          </ScrollReveal>
          <ScrollReveal>
            <Contact />
          </ScrollReveal>
        </Box>
      </>
    </>
  );
}
