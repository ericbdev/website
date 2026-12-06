import type { Config } from "tailwindcss";

import { LOGO_SIZES } from "./app/config/constants";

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
        masthead: "1000",
        // The home page's flying logo, above the sticky header.
        flyer: "1001",
        // The skip link, above everything while it has focus.
        skip: "1002",
      },
      fontFamily: {
        display: ["system-ui", "sans-serif"],
      },
    },
    fontFamily: {
      sans: ["system-ui", "sans-serif"],
    },
  },
  plugins: [],
} as Config;

export default config;
