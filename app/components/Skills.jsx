import { Box, Container, Typography, Chip, Divider } from "@mui/material";

const SKILL_CATEGORIES = [
  {
    label: "Core Frontend",
    skills: ["Next.js", "React.js", "TypeScript", "JavaScript", "JSX"],
  },
  {
    label: "State & Data",
    skills: ["Redux Toolkit", "RTK Query", "Zustand", "Context API", "React Query", "RxJS"],
  },
  {
    label: "Styling & UI",
    skills: ["Material UI", "Tailwind CSS", "SCSS / Sass", "LESS", "CSS3", "HTML5"],
  },
  {
    label: "Performance & Standards",
    skills: ["PWA", "Core Web Vitals", "WCAG", "React Hooks", "DOM Manipulation"],
  },
  {
    label: "Visualisation",
    skills: ["Highcharts", "React Router", "REST / RESTful APIs", "GraphQL"],
  },
  {
    label: "Mobile",
    skills: ["React Native"],
  },
  {
    label: "Backend & Infra",
    skills: ["Node.js", "Express.js", "MongoDB", "PostgreSQL", "Docker", "AWS", "Microservices"],
  },
  {
    label: "Tooling",
    skills: ["Git", "GitHub Actions", "Bitbucket", "Jira (Agile)", "NPM", "Copilot"],
  },
];

export default function Skills() {
  return (
    <Box id="skills" sx={{ py: { xs: 6, md: 10 } }}>
      <Container maxWidth="md">
        <Typography variant="overline" color="primary.main" letterSpacing={3} fontSize="0.7rem">
          Expertise
        </Typography>
        <Typography
          variant="h3"
          fontWeight={500}
          letterSpacing={-0.5}
          mt={0.5}
          mb={5}
          sx={{ fontSize: { xs: "1.8rem", md: "2.2rem" }, color: "text.primary" }}
        >
          Skills & technologies
        </Typography>

        <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
          {SKILL_CATEGORIES.map(({ label, skills }) => (
            <Box key={label}>
              <Typography
                variant="caption"
                color="text.disabled"
                fontSize="0.7rem"
                letterSpacing={1.5}
                textTransform="uppercase"
                mb={1}
                display="block"
              >
                {label}
              </Typography>
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                {skills.map((skill) => (
                  <Chip
                    key={skill}
                    label={skill}
                    size="small"
                    sx={{
                      bgcolor: "background.paper",
                      border: "1px solid",
                      borderColor: "divider",
                      color: "text.secondary",
                      fontSize: "0.72rem",
                      borderRadius: 1.5,
                      height: 28,
                      transition: "all 0.2s",
                      "&:hover": {
                        bgcolor: "rgba(124,58,237,0.08)",
                        borderColor: "rgba(124,58,237,0.35)",
                        color: "primary.main",
                        cursor: "default",
                      },
                    }}
                  />
                ))}
              </Box>
              <Divider sx={{ mt: 2.5, borderColor: "divider" }} />
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
