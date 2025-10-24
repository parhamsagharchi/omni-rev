const plugin = require("tailwindcss/plugin");
const { parseColor } = require("tailwindcss/lib/util/color");
const toRGB = (hex) => parseColor(hex).color.join(" ");

module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./src/**/*.scss",
    "./stories/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    container: { center: true },
    extend: {
      colors: {
        primary: "rgb(var(--primary) / <alpha-value>)",
        primaryStrong: "rgb(var(--primary-strong) / <alpha-value>)",
        background: "rgb(var(--bg) / <alpha-value>)",
        foreground: "rgb(var(--fg) / <alpha-value>)",
        muted: "rgb(var(--muted) / <alpha-value>)",
        border: "rgb(var(--border) / <alpha-value>)",
        surface: "rgb(var(--surface) / <alpha-value>)",


        sidebar: "rgb(var(--sidebar) / <alpha-value>)",
        menuSelected: "rgb(var(--menu-selected) / <alpha-value>)",
      },
      fontFamily: {
        "open-sans": ['"Open Sans"', "ui-sans-serif", "system-ui", "sans-serif"],
      },

      boxShadow: {
        soft: "0 1px 2px rgba(0,0,0,0.04), 0 4px 10px rgba(0,0,0,0.03)",
      },
      borderRadius: {
        xl: "0.75rem",
      },
    },
  },
  plugins: [
    plugin(({ addBase }) => {
      addBase({
        ":root": {

          "--primary": toRGB("#44E457"),       
          "--primary-strong": toRGB("#16A34A"), 


          "--bg": toRGB("#FFFFFF"),  
          "--surface": toRGB("#FFFFFF"),
          "--fg": toRGB("#111827"),
          "--muted": toRGB("#F3F4F6"), 
          "--border": toRGB("#D1D5DB"),


          "--sidebar": toRGB("#F4FBF7"),
          "--menu-selected": toRGB("#E8F7EE"),
        },
      });
    }),
  ],
};