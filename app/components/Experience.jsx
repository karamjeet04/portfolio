import { Box, Container, Typography, Stack, Chip } from "@mui/material";

const experience = [
  {
    role: "Senior Software Engineer",
    company: "Bajaj Finserv",
    period: "July 2025 – Present",
    description:
      "Building scalable full-stack applications, developing robust backend services, and integrating Generative AI solutions to enhance automation and development efficiency.",
    technology: ["React.js", "Next.js", "Java", "Node.js", "Spring Boot"],
  },
  {
    role: "Full Stack Developer",
    company: "Growth Natives",
    period: "Nov 2023 – July 2025",
    description:
      "Developed AI-powered tools, integrated analytics platforms, and optimized application performance while delivering scalable frontend solutions.",
    technology: ["React.js", "Next.js", "Java", "Node.js", "Spring Boot"],
  },
  {
    role: "Software Developer",
    company: "Appscrip",
    period: "Jan 2022 – Nov 2023",
    description:
      "Developed responsive, scalable frontend applications, integrated REST APIs and analytics platforms, and optimized application performance.",
    technology: ["React.js", "Next.js", "JavaScript", "SCSS", "REST APIs"],
  },
];


export default function Experience() {
  return (
    <Box
      component="section"
      id="experience"
      sx={{
        py: { xs: 6, sm: 8, md: 10 },
        width: "100%",
      }}
    >
      <Container maxWidth="md">
        {/* Section heading */}
        <Typography
          variant="h3"
          fontWeight={500}
          letterSpacing="-0.5px"
          sx={{
            mb: { xs: 4, md: 6 },
            fontSize: {
              xs: "1.8rem",
              sm: "2rem",
              md: "2.2rem",
            },
            color: "text.primary",
            textAlign: { xs: "center", sm: "left" },
          }}
        >
          Professional Experience
        </Typography>

        {/* Timeline container */}
        <Box
          sx={{
            position: "relative",
            pl: 0,
          }}
        >
          {/* Vertical timeline track */}
          <Box
            sx={{
              position: "absolute",
              top: "6px",
              bottom: "6px",
              left: "9px",
              width: "2px",
              bgcolor: "divider",
              borderRadius: 5,
              overflow: "hidden",
            }}
          >
            {/* Animated light travelling bottom to top */}
            <Box
              sx={{
                position: "absolute",
                left: 0,
                width: "100%",
                height: "35%",
                background: (theme) =>
                  `linear-gradient(
                    to top,
                    transparent,
                    ${theme.palette.info.light},
                    ${theme.palette.info.main}
                  )`,
                animation: "timelineRise 2.5s linear infinite",

                "@keyframes timelineRise": {
                  "0%": {
                    top: "100%",
                  },
                  "100%": {
                    top: "-35%",
                  },
                },
              }}
            />
          </Box>

          {/* Experience items */}
          <Stack spacing={{ xs: 3, md: 4 }}>
            {experience.map((item) => (
              <Box
                key={item.company}
                sx={{
                  display: "grid",
                  gridTemplateColumns: "20px minmax(0, 1fr)",
                  columnGap: { xs: 1.5, sm: 2.5 },
                  position: "relative",
                }}
              >
                {/* Timeline dot */}
                <Box
                  sx={{
                    width: "20px",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "flex-start",
                    pt: "5px",
                    position: "relative",
                    zIndex: 1,
                  }}
                >
                  <Box
                    sx={{
                      width: "12px",
                      height: "12px",
                      flexShrink: 0,
                      borderRadius: "50%",
                      bgcolor: "background.default",
                      border: "2px solid",
                      borderColor: "info.main",
                      boxShadow: (theme) =>
                        `0 0 8px ${theme.palette.info.main}55`,
                    }}
                  />
                </Box>

                {/* Experience card */}
                <Box
                  sx={{
                    minWidth: 0,
                    p: { xs: 2, sm: 2.5, md: 3 },
                    borderRadius: 2.5,
                    bgcolor: "transparent",
                    border: "1px solid",
                    borderColor: "divider",
                    transition: "border-color 0.25s ease",

                    "&:hover": {
                      borderColor: "info.main",
                    },
                  }}
                >
                  {/* Role and duration */}
                  <Stack
                    direction={{ xs: "column", sm: "row" }}
                    spacing={0.75}
                    sx={{
                      justifyContent: "space-between",
                      alignItems: {
                        xs: "flex-start",
                        sm: "center",
                      },
                      mb: 0.75,
                    }}
                  >
                    <Typography
                      variant="h6"
                      fontWeight={600}
                      color="text.primary"
                      sx={{
                        fontSize: {
                          xs: "0.95rem",
                          sm: "1rem",
                        },
                      }}
                    >
                      {item.role}
                    </Typography>

                    <Typography
                      variant="caption"
                      color="text.secondary"
                      sx={{
                        fontSize: "0.72rem",
                        whiteSpace: "normal",
                      }}
                    >
                      {item.period}
                    </Typography>
                  </Stack>

                  {/* Company */}
                  <Typography
                    variant="body2"
                    color="info.main"
                    fontWeight={600}
                    sx={{ mb: 1.5 }}
                  >
                    {item.company}
                  </Typography>

                  {/* Description */}
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{
                      fontSize: "0.82rem",
                      lineHeight: 1.8,
                      mb: 2,
                    }}
                  >
                    {item.description}
                  </Typography>

                  {/* Technology stack */}
                  <Stack
                    direction="row"
                    sx={{
                      flexWrap: "wrap",
                      gap: 0.8,
                    }}
                  >
                    {item.technology.map((tech) => (
                      <Chip
                        key={tech}
                        label={tech}
                        size="small"
                        variant="outlined"
                        sx={{
                          height: 25,
                          borderRadius: 1.5,
                          fontSize: "0.68rem",
                          color: "text.secondary",
                          borderColor: "divider",
                        }}
                      />
                    ))}
                  </Stack>
                </Box>
              </Box>
            ))}
          </Stack>
        </Box>
      </Container>
    </Box>
  );
}

