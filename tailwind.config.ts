import type { Config } from "tailwindcss";
const LOGO_SIZES = {
  short: {
    width: 212,
    height: 120,
  },
  full: {
    width: 370,
    height: 120,
  },
};

const config = {
  content: ["./app/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        accent: {
          dark: "#178f95",
          base: "#1eb9c1",
          light: "#21ced7",
          lighter: "#5fdfe6",
          // 5.9:1 on white. Use for text and filled controls; the lighter
          // accents fail WCAG AA contrast for body-size text.
          ink: "#0f6f74",
        },
      },
      height: {
        "logo-eb": `${LOGO_SIZES.full.height / 2}px`,
      },
      width: {
        "logo-eb--full": `${LOGO_SIZES.full.width / 2}px`,
        "logo-eb--short": `${LOGO_SIZES.short.width / 2}px`,
      },
      zIndex: {
        root: "100",
        masthead: "1000",
        main: "500",
      },
      fontFamily: {
        display: ["Roboto", "system-ui", "sans-serif"],
      },
    },
    fontFamily: {
      sans: ["Open Sans", "system-ui", "sans-serif"],
    },
  },
  plugins: [],
} as Config;

export default config;
