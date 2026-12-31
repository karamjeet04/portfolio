import { Box, Container, Typography, Button, Chip, Stack } from "@mui/material";
import DownloadIcon from "@mui/icons-material/Download";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

export default function Hero() {
  return (
    <Box
      id="about"
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        pt: 10,
        pb: 6,
        background: "radial-gradient(ellipse at 20% 50%, rgba(124,58,237,0.08) 0%, transparent 60%)",
      }}
    >
      <Container maxWidth="md">
        <Chip
          label="Open to opportunities"
          size="small"
          sx={{
            mb: 3,
            bgcolor: "rgba(124,58,237,0.1)",
            color: "primary.main",
            border: "1px solid",
            borderColor: "rgba(124,58,237,0.3)",
            fontSize: "0.72rem",
            "& .MuiChip-label": { px: 1.5 },
          }}
        />

        <Typography
          variant="h1"
          sx={{
            fontSize: { xs: "2.5rem", sm: "3.5rem", md: "4.5rem" },
            fontWeight: 500,
            lineHeight: 1.1,
            letterSpacing: "-2px",
            mb: 3,
            color: "text.primary",
          }}
        >
          Frontend Developer
          <Box component="span" display="block" color="primary.main">
            crafting scalable
          </Box>
          web experiences.
        </Typography>

        <Typography
          variant="body1"
          sx={{
            color: "text.secondary",
            fontSize: "1rem",
            lineHeight: 1.8,
            maxWidth: 560,
            mb: 4,
          }}
        >
          5 years building clean, optimized interfaces with React, Next.js & TypeScript.
          Passionate about performance, accessibility, and great developer experience.
        </Typography>

        <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
          <Button
            variant="contained"
            endIcon={<ArrowForwardIcon />}
            onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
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
          {/* <Button
            variant="outlined"
            startIcon={<DownloadIcon />}
            href="/cv.pdf"
            download
            sx={{
              borderRadius: 2,
              px: 3,
              py: 1.2,
              fontSize: "0.85rem",
              color: "text.primary",
              borderColor: "divider",
              "&:hover": { borderColor: "primary.main", color: "primary.main", bgcolor: "transparent" },
            }}
          >
            Download CV
          </Button> */}
        </Stack>

        {/* Stats row */}
        <Stack direction="row" spacing={4} mt={6}>
          {[
            { value: "5+", label: "Years experience" },
            { value: "20+", label: "Projects shipped" },
            { value: "10+", label: "Technologies" },
          ].map(({ value, label }) => (
            <Box key={label}>
              <Typography variant="h5" fontWeight={600} color="primary.main">{value}</Typography>
              <Typography variant="caption" color="text.secondary" fontSize="0.75rem">{label}</Typography>
            </Box>
          ))}
        </Stack>
      </Container>
    </Box>
  );
}
