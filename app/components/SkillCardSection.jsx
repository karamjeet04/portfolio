import { Box, Card, Chip, Typography, LinearProgress } from "@mui/material";

export default function SkillCardSection() {
  const skills = [
    {
      title: "Frontend Development",
      items: [
        ["React.js", "Advanced"],
        ["Next.js", "Advanced"],
        ["Angular", "Advanced"],
        ["TypeScript", "Advanced"],
        ["JavaScript", "Expert"],
      ],
    },
    {
      title: "Backend Development",
      items: [
        ["Node.js", "Advanced"],
        ["NestJS", "Advanced"],
        ["Python", "Proficient"],
        ["Java", "Advanced"],
        ["Spring Boot", "Proficient"],
      ],
    },
    {
      title: "Cloud & DevOps",
      items: [
        ["AWS", "Advanced"],
        ["Azure", "Advanced"],
        ["Google Cloud", "Proficient"],
        ["Docker", "Advanced"],
        ["CI/CD", "Advanced"],
      ],
    },
    {
      title: "Databases",
      items: [
        ["PostgreSQL", "Advanced"],
        ["MongoDB", "Advanced"],
        ["MySQL", "Advanced"],
        ["OracleDB", "Proficient"],
        ["Supabase", "Proficient"],
      ],
    },
    {
      title: "Tools & Others",
      items: [
        ["Git", "Expert"],
        ["Linux", "Proficient"],
        ["Agile / Scrum", "Advanced"],
      ],
    },
  ];

  const getLevel = (level) => {
    switch (level) {
      case "Expert":
        return 95;
      case "Advanced":
        return 85;
      default:
        return 65;
    }
  };

  return (
    <Box component="section" id="skills" sx={{ width: "100%" }}>
      <Box
        sx={{
          background: "transparent",
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, 1fr)",
            lg: "repeat(3, 1fr)",
          },
          gap: { xs: 2, md: 2.5 },
        }}
      >
        {skills.map((group) => (
          <Card
            key={group.title}
            elevation={0}
            sx={{
              p: { xs: 2.5, md: 3 },
              borderRadius: 3,
              background: "transparent",
              border: 1,
              borderColor: "divider",
              transition: "transform 0.25s ease, box-shadow 0.25s ease",
              "&:hover": {
                transform: "translateY(-4px)",
                boxShadow: 4,
              },
            }}
          >
            {/* Skill category */}
            <Typography
              variant="h6"
              sx={{
                fontSize: "1rem",
                fontWeight: 600,
                color: "primary.main",
                mb: 3,
              }}
            >
              {group.title}
            </Typography>

            {/* Individual skills */}
            {group.items.map(([skill, level]) => (
              <Box key={skill} sx={{ mb: 2.2 }}>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 1,
                    mb: 1,
                  }}
                >
                  <Typography
                    variant="body2"
                    sx={{ fontWeight: 500, color: "text.primary" }}
                  >
                    {skill}
                  </Typography>

                  <Chip
                    label={level}
                    size="small"
                    color={
                      level === "Expert"
                        ? "success"
                        : level === "Advanced"
                          ? "primary"
                          : "secondary"
                    }
                    sx={{
                      height: 21,
                      fontSize: "0.65rem",
                      fontWeight: 600,
                      ...(level === "Advanced" && {
                        bgcolor: "info.light",
                        color: "dark",
                      }),
                    }}
                  />
                </Box>

                {/* Skill progress */}
                <Box
                  sx={{
                    display: "flex",
                    gap: "4px",
                    width: "100%",
                  }}
                >
                  {Array.from({ length: 5 }).map((_, index) => {
                    const percentage = getLevel(level);
                    const fill = Math.min(
                      100,
                      Math.max(0, (percentage - index * 20) * 5),
                    );

                    return (
                      <Box
                        key={index}
                        sx={(theme) => ({
                          flex: 1,
                          height: 5,
                          borderRadius: 1,
                          background: `linear-gradient(
                          
  to right,
  #9abdcd ${fill}%,
  ${theme.palette.action.hover} ${fill}%
)`,
                        })}
                      />
                    );
                  })}
                </Box>
              </Box>
            ))}
          </Card>
        ))}
      </Box>
    </Box>
  );
}
