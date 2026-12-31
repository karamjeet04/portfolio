// app/layout.jsx
import { ThemeProvider } from "./theme";   // ← your new theme.js

export const metadata = {
  title: "Your Name – Frontend Developer",
  description: "Portfolio of a Frontend Developer specializing in React, Next.js & TypeScript.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {/*
          ThemeProvider now does THREE things:
            1. Holds the dark/light mode state
            2. Builds and applies the MUI theme
            3. Renders CssBaseline for global resets

          Everything inside gets the correct theme automatically.
        */}
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
