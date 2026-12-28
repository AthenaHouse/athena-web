import { createGlobalStyle } from "styled-components";
import {
  appwhite,
  bluetext,
  border,
  darkgold,
  greytext,
  lightgold,
  navy,
  steelblue,
  surface,
} from "./colors.styles.jsx";

export const GlobalStyle = createGlobalStyle`
  :root {
    --navy: ${navy};
    --blue: ${steelblue};
    --blue-text: ${bluetext};
    --gold: ${darkgold};
    --gold-light: ${lightgold};
    --grey-text: ${greytext};
    --surface: ${surface};
    --border: ${border};
    --radius: 16px;
    --shadow: 0 1px 2px rgba(11, 31, 51, 0.06), 0 8px 24px rgba(11, 31, 51, 0.08);
    --header-height: 76px;
  }

  *, *::before, *::after {
    box-sizing: border-box;
  }

  html {
    scroll-behavior: smooth;
  }

  body {
    margin: 0;
    font-family: Inter, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
    line-height: 1.6;
    color: ${greytext};
    background: ${appwhite};
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  h1, h2, h3, h4, h5 {
    color: ${navy};
    line-height: 1.2;
    letter-spacing: -0.01em;
  }

  a {
    color: ${bluetext};
  }

  img {
    max-width: 100%;
  }

  :focus-visible {
    outline: 3px solid ${steelblue};
    outline-offset: 3px;
    border-radius: 4px;
  }

  @media (prefers-reduced-motion: reduce) {
    html { scroll-behavior: auto; }
    *, *::before, *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
    }
  }
`;

export const visuallyHidden = `
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
`;
