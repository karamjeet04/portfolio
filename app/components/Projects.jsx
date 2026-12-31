import { Box, Container, Typography, Card, CardContent, Chip, Stack, IconButton } from "@mui/material";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import GitHubIcon from "@mui/icons-material/GitHub";

const PROJECTS = [
  {
    title: "Analytics Dashboard",
    description:
      "Real-time data visualization platform with interactive charts, filters, and drill-down reporting. Heavily optimized for Core Web Vitals and WCAG AA compliance.",
    stack: ["Next.js", "TypeScript", "Highcharts", "Redux Toolkit", "Material UI"],
    github: "#",
    live: "#",
  },
  {
    title: "E-Commerce PWA",
    description:
      "Progressive Web App with offline support, push notifications, and seamless cart/checkout. GraphQL API, containerised backend, CI/CD pipeline via GitHub Actions.",
    stack: ["React.js", "Node.js", "PostgreSQL", "GraphQL", "Docker"],
    github: "#",
    live: "#",
  },
  {
    title: "Cross-Platform Mobile App",
    description:
      "React Native application with real-time sync, microservices architecture, and RxJS-powered state streams. Deployed to iOS & Android.",
    stack: ["React Native", "RxJS", "MongoDB", "Express.js", "AWS"],
    github: "#",
    live: "#",
  },
  {
    title: "Design System & Component Library",
    description:
      "Reusable MUI-based component library with Storybook docs, SCSS theming, accessibility audit, and automated visual regression tests.",
    stack: ["React.js", "TypeScript", "Material UI", "SCSS", "Storybook"],
    github: "#",
    live: "#",
  },
];

export default function Projects() {
  return (
    <Box id="projects" sx={{ py: { xs: 6, md: 10 }, bgcolor: "background.default" }}>
      <Container maxWidth="md">
        <Typography variant="overline" color="primary.main" letterSpacing={3} fontSize="0.7rem">
          Work
        </Typography>
        <Typography
          variant="h3"
          fontWeight={500}
          sx={{ fontSize: { xs: "1.8rem", md: "2.2rem" }, color: "text.primary" , marginBottom : "20px"}}
        >
          Featured projects
        </Typography>

        <Stack spacing={2}>
          {PROJECTS.map((project) => (
            <Card
              key={project.title}
              variant="outlined"
              sx={{
                bgcolor: "background.paper",
                borderColor: "divider",
                borderRadius: 3,
                transition: "border-color 0.2s",
                "&:hover": { borderColor: "primary.main" },
              }}
            >
              <CardContent sx={{ p: 2.5, "&:last-child": { pb: 2.5 } }}>
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 1 }}>
                  <Typography fontWeight={500} fontSize="0.95rem" color="text.primary">
                    {project.title}
                  </Typography>
                  <Box>
                    <IconButton size="small" href={project.github} target="_blank" sx={{ color: "text.disabled", "&:hover": { color: "primary.main" } }}>
                      <GitHubIcon sx={{ fontSize: 17 }} />
                    </IconButton>
                    <IconButton size="small" href={project.live} target="_blank" sx={{ color: "text.disabled", "&:hover": { color: "primary.main" } }}>
                      <OpenInNewIcon sx={{ fontSize: 17 }} />
                    </IconButton>
                  </Box>
                </Box>

                <Typography variant="body2" color="text.secondary" lineHeight={1.7} mb={1.5} fontSize="0.82rem">
                  {project.description}
                </Typography>

                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.75 }}>
                  {project.stack.map((tech) => (
                    <Chip
                      key={tech}
                      label={tech}
                      size="small"
                      sx={{
                        height: 22,
                        fontSize: "0.68rem",
                        bgcolor: "rgba(255,255,255,0.04)",
                        color: "text.disabled",
                        border: "none",
                        borderRadius: 1,
                      }}
                    />
                  ))}
                </Box>
              </CardContent>
            </Card>
          ))}
        </Stack>
      </Container>
    </Box>
  );
}
