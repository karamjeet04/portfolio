
"use client";

import {
  Box,
  Container,
  Grid,
  Typography,
  Paper,
  useTheme,
} from "@mui/material";

import CodeIcon from "@mui/icons-material/Code";
import PaletteIcon from "@mui/icons-material/Palette";
import AutoFixHighIcon from "@mui/icons-material/AutoFixHigh";
import LaptopMacIcon from "@mui/icons-material/LaptopMac";

const features = [
  {
    title: "Interactive UI",
    description:
      "Creating engaging user interfaces with smooth animations and transitions",
    icon: <CodeIcon sx={{ fontSize: { xs: 28, sm: 34 } }} />,
    gradient: "linear-gradient(135deg, #3b82f6, #2563eb)",
    line: "linear-gradient(to right, #3b82f6, #2563eb)",
  },
  {
    title: "Creative Design",
    description:
      "Implementing unique and creative design solutions with modern aesthetics",
    icon: <PaletteIcon sx={{ fontSize: { xs: 28, sm: 34 } }} />,
    gradient: "linear-gradient(135deg, #a855f7, #7e22ce)",
    line: "linear-gradient(to right, #a855f7, #7e22ce)",
  },
  {
    title: "Animations",
    description:
      "Bringing websites to life with captivating animations and effects",
    icon: <AutoFixHighIcon sx={{ fontSize: { xs: 28, sm: 34 } }} />,
    gradient: "linear-gradient(135deg, #22c55e, #15803d)",
    line: "linear-gradient(to right, #22c55e, #15803d)",
  },
  {
    title: "Responsive",
    description:
      "Building fully responsive websites that work seamlessly across all devices",
    icon: <LaptopMacIcon sx={{ fontSize: { xs: 28, sm: 34 } }} />,
    gradient: "linear-gradient(135deg, #eab308, #ca8a04)",
    line: "linear-gradient(to right, #eab308, #ca8a04)",
  },
];

export default function CreativeWork() {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  return (
    <Box
      component="section"
      sx={{
        position: "relative",
        overflow: "hidden",
        py: { xs: 8, sm: 10, md: 16 },
        background: isDark
          ? "linear-gradient(to bottom, #0f172a 0%, #111827 100%)"
          : "linear-gradient(to bottom, #ffffff 0%, #f8fafc 100%)",
      }}
    >
      {/* BACKGROUND SKY */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
          background: isDark
            ? "linear-gradient(to bottom, #020617 0%, #172554 45%, #1e3a8a 100%)"
            : "linear-gradient(to bottom, #93c5fd 0%, #bfdbfe 45%, #dbeafe 100%)",
          transition: "background 0.4s ease",
        }}
      />

      {/* SUN / MOON */}
      <Box
        sx={{
          position: "absolute",
          top: { xs: 45, sm: 60, md: 80 },
          right: { xs: "10%", sm: "15%", md: "22%" },
          width: { xs: 55, sm: 70, md: isDark ? 70 : 90 },
          height: { xs: 55, sm: 70, md: isDark ? 70 : 90 },
          borderRadius: "50%",
          background: isDark ? "#e5e7eb" : "#f59e0b",
          boxShadow: isDark
            ? `
              0 0 40px rgba(255,255,255,0.3),
              0 0 80px rgba(255,255,255,0.2),
              0 0 120px rgba(255,255,255,0.1)
            `
            : `
              0 0 50px rgba(255,165,0,0.4),
              0 0 90px rgba(255,165,0,0.3),
              0 0 130px rgba(255,165,0,0.2)
            `,
          animation: "float 6s ease-in-out infinite",
          zIndex: 1,

          "@keyframes float": {
            "0%": {
              transform: "translateY(0px) scale(1)",
            },
            "50%": {
              transform: "translateY(-12px) scale(1.04)",
            },
            "100%": {
              transform: "translateY(0px) scale(1)",
            },
          },
        }}
      />

      {/* CLOUDS - LIGHT MODE */}
      {!isDark &&
        [1, 2, 3, 4, 5].map((item, i) => (
          <Box
            key={item}
            sx={{
              position: "absolute",
              top: `${10 + i * 7}%`,
              left: { xs: `${i * 18 - 5}%`, sm: `${5 + i * 18}%` },
              width: { xs: 90, sm: 120, md: 150 },
              height: { xs: 40, sm: 55, md: 70 },
              borderRadius: "999px",
              background: "rgba(255,255,255,0.8)",
              filter: "blur(18px)",
              animation: `cloudMove ${20 + i * 3}s linear infinite`,
              zIndex: 1,

              "@keyframes cloudMove": {
                "0%": {
                  transform: "translateX(0px)",
                },
                "50%": {
                  transform: "translateX(40px)",
                },
                "100%": {
                  transform: "translateX(0px)",
                },
              },
            }}
          />
        ))}

      {/* WAVES */}
      <Box
        sx={{
          position: "absolute",
          bottom: { xs: -20, md: -40 },
          left: 0,
          width: "100%",
          zIndex: 1,
          lineHeight: 0,
        }}
      >
        <Box
          component="svg"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
          sx={{
            display: "block",
            width: "100%",
            height: { xs: 140, sm: 220, md: 320 },
            fill: isDark ? "#374151" : "#e2e8f0",
            opacity: 0.9,
          }}
        >
          <path d="M0,192L48,197.3C96,203,192,213,288,229.3C384,245,480,267,576,250.7C672,235,768,181,864,181.3C960,181,1056,235,1152,234.7C1248,235,1344,181,1392,154.7L1440,128L1440,320L0,320Z" />
        </Box>
      </Box>

      {/* CONTENT */}
      <Container
        maxWidth="lg"
        sx={{
          position: "relative",
          zIndex: 2,
        }}
      >
        {/* HEADER */}
        <Box
          sx={{
            mb: { xs: 5, sm: 7, md: 10 },
            textAlign: { xs: "center", sm: "left" },
          }}
        >
          <Typography
            variant="h3"
            sx={{
              fontWeight: 800,
              mb: 2,
              color: isDark ? "#fff" : "#111827",
              fontSize: {
                xs: "1.9rem",
                sm: "2.4rem",
                md: "3rem",
              },
            }}
          >
            Creative Work
          </Typography>

          <Typography
            sx={{
              color: isDark ? "#d1d5db" : "#4b5563",
              maxWidth: 700,
              mx: { xs: "auto", sm: 0 },
              fontSize: { xs: "0.9rem", sm: "1.05rem" },
              lineHeight: 1.7,
            }}
          >
            Bringing ideas to life through innovative design and seamless
            interactions
          </Typography>
        </Box>

        {/* FEATURE CARDS */}
        <Grid container spacing={{ xs: 2, sm: 3, md: 6 }}>
          {features.map((item, index) => (
            <Grid size={{ xs: 12, sm: 6 }} key={item.title}>
              <Paper
                elevation={0}
                sx={{
                  display: "flex",
                  flexDirection: { xs: "column", sm: "row" },
                  alignItems: { xs: "center", sm: "flex-start" },
                  textAlign: { xs: "center", sm: "left" },
                  gap: { xs: 2, sm: 2.5, md: 3 },
                  height: "100%",
                  p: { xs: 2.5, sm: 3, md: 4 },
                  borderRadius: { xs: "18px", md: "24px" },

                  background: isDark
                    ? "rgba(17,24,39,0.55)"
                    : "rgba(255,255,255,0.65)",

                  border: isDark
                    ? "1px solid rgba(255,255,255,0.08)"
                    : "1px solid rgba(255,255,255,0.4)",

                  backdropFilter: "blur(16px)",
                  transition: "all 0.4s ease",
                  cursor: "pointer",

                  "&:hover": {
                    transform: {
                      xs: "none",
                      sm: "translateY(-8px)",
                    },

                    background: isDark
                      ? "rgba(17,24,39,0.78)"
                      : "rgba(255,255,255,0.85)",

                    boxShadow: isDark
                      ? "0 20px 60px rgba(0,0,0,0.45)"
                      : "0 20px 60px rgba(0,0,0,0.08)",
                  },

                  "@media (prefers-reduced-motion: reduce)": {
                    animation: "none",
                    transition: "none",
                  },
                }}
              >
                {/* ICON */}
                <Box
                  sx={{
                    width: { xs: 58, sm: 64, md: 72 },
                    height: { xs: 58, sm: 64, md: 72 },
                    borderRadius: { xs: "16px", md: "20px" },
                    background: item.gradient,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#fff",
                    flexShrink: 0,
                    boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
                    animation: "floatIcon 4s ease-in-out infinite",

                    "@keyframes floatIcon": {
                      "0%": {
                        transform: "translateY(0px) rotate(0deg)",
                      },
                      "50%": {
                        transform: "translateY(-5px) rotate(4deg)",
                      },
                      "100%": {
                        transform: "translateY(0px) rotate(0deg)",
                      },
                    },
                  }}
                >
                  {item.icon}
                </Box>

                {/* TEXT */}
                <Box
                  sx={{
                    flex: 1,
                    minWidth: 0,
                    width: { xs: "100%", sm: "auto" },
                  }}
                >
                  <Typography
                    variant="h5"
                    sx={{
                      fontWeight: 700,
                      mb: 1.5,
                      fontSize: {
                        xs: "1.1rem",
                        sm: "1.2rem",
                        md: "1.5rem",
                      },
                      color: isDark ? "#fff" : "#111827",
                    }}
                  >
                    {item.title}
                  </Typography>

                  <Typography
                    sx={{
                      color: isDark ? "#d1d5db" : "#4b5563",
                      lineHeight: 1.8,
                      fontSize: {
                        xs: "0.82rem",
                        sm: "0.88rem",
                        md: "0.95rem",
                      },
                    }}
                  >
                    {item.description}
                  </Typography>

                  {/* COLOUR LINE */}
                  <Box
                    sx={{
                      mt: 3,
                      height: "3px",
                      borderRadius: "999px",
                      background: item.line,
                      width: "100%",
                    }}
                  />
                </Box>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
