# Portfolio – Setup Guide

## Install dependencies

```bash
npm install @mui/material @mui/icons-material @emotion/react @emotion/styled
```

## File structure

Drop the files into your existing project like this:

```
src/
├── App.jsx                          ← replace or merge your existing App
├── theme.js                         ← MUI dark theme
└── components/
    └── portfolio/
        ├── Navbar.jsx
        ├── Hero.jsx
        ├── Skills.jsx
        ├── Projects.jsx
        ├── Experience.jsx
        └── Contact.jsx
```

## Customise

| File | What to update |
|---|---|
| `Hero.jsx` | Your name, title, tagline, stats |
| `Skills.jsx` | Add/remove skill tags per category |
| `Projects.jsx` | Replace project cards with your real projects + GitHub/live links |
| `Experience.jsx` | Your actual employers, roles, dates |
| `Contact.jsx` | Your email, GitHub URL, LinkedIn URL |
| `theme.js` | Swap `primary.main` colour if you want a different accent |
| `Navbar.jsx` | Change the `YN` logo initials |

## Google Fonts (optional)

Add this to your `index.html` `<head>` for Inter font:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
```

## Next.js users

Wrap `_app.js` with the ThemeProvider instead of App.jsx:

```jsx
import { ThemeProvider, CssBaseline } from "@mui/material";
import theme from "../src/theme";

export default function MyApp({ Component, pageProps }) {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Component {...pageProps} />
    </ThemeProvider>
  );
}
```
