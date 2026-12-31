"use client";
import { Box, Container, Typography, Button, Stack, IconButton } from "@mui/material";
import EmailIcon from "@mui/icons-material/Email";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";

export default function Contact() {

const mailFunction = () => {
  const email = document.createElement("a");
  email.href = "mailto:karamjeet.04singh@gmail.com";
  email.click();
};
  return (
    <Box id="contact" sx={{ py: { xs: 6, md: 10 } }}>
      <Container maxWidth="md">
        <Box
          sx={{
            bgcolor: "rgba(124,58,237,0.05)",
            border: "1px solid",
            borderColor: "rgba(124,58,237,0.18)",
            borderRadius: 4,
            p: { xs: 3, md: 5 },
            textAlign: "center",
          }}
        >
          <Typography variant="overline" color="primary.main" letterSpacing={3} fontSize="0.7rem">
            Contact
          </Typography>
          <Typography
            variant="h3"
            fontWeight={500}
            letterSpacing={-0.5}
            mt={1}
            mb={2}
            sx={{ fontSize: { xs: "1.8rem", md: "2.2rem" }, color: "text.primary" }}
          >
            Let's work together
          </Typography>
          <Typography variant="body2" color="text.secondary" mb={3.5} mx="auto"  fontSize="0.85rem">
            Available for full-time roles, freelance projects, and collaborations.
            I'm always happy to talk about interesting problems.
          </Typography>

          <Button
            component="a"
            variant="contained"
            startIcon={<EmailIcon />}
            href="mailto:karamjeet.04singh@gmail.com"
            target="_blank"
            // rel="noopener noreferrer"
            // onClick={mailFunction}
            sx={{
              mt: 3,
              borderRadius: 2,
              px: 3.5,
              py: 1.2,
              fontSize: "0.85rem",
              fontWeight: 500,
              bgcolor: "primary.main",
              "&:hover": { bgcolor: "primary.dark" },
              mb: 3,
            }}
          >
            Send an email
          </Button>

          <Box>
            <Stack direction="row"  spacing={1}>
              <IconButton
                href="https://github.com/karamjeet04"
                target="_blank"
                sx={{ color: "text.secondary", "&:hover": { color: "primary.main" } }}
              >
                <GitHubIcon />
              </IconButton>
              <IconButton
                href="https://linkedin.com/in/karamjeet04singh"
                target="_blank"
                sx={{ color: "text.secondary", "&:hover": { color: "primary.main" } }}
              >
                <LinkedInIcon />
              </IconButton>
            </Stack>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
