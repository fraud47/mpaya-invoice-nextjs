import { type Config } from "tailwindcss";

// Paste the color palette from Horizon UI here.  You can copy the values
// from their documentation or inspect the CSS variables in the demo.
// The names used below (primary, secondary, accent, etc.) should match
// the tokens used in your shadcn component variants (bg-primary, text-
// primary-foreground, etc.).
const horizonColors = {
  primary: "#5E72E4",
  "primary-foreground": "#FFFFFF",
  secondary: "#11CDEF",
  "secondary-foreground": "#FFFFFF",
  destructive: "#EF4E31",
  "destructive-foreground": "#FFFFFF",
  muted: "#F3F4F6",
  "muted-foreground": "#6B7280",
  accent: "#FAFBFF",
  "accent-foreground": "#334155",
  // add additional tokens as needed (success, warning, info, gray, etc.)
};

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ...horizonColors,
      },
    },
  },
  plugins: [],
};

export default config;
