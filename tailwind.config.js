const plugin = require("tailwindcss/plugin");
const { parseColor } = require("tailwindcss/lib/util/color");
const toRGB = (hex) => parseColor(hex).color.join(" ");

module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./src/**/*.scss", "./stories/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: { center: true },
    extend: {
      colors: {
        primary: "rgb(var(--primary) / <alpha-value>)",
        background: "rgb(var(--bg) / <alpha-value>)",
        foreground: "rgb(var(--fg) / <alpha-value>)",
        muted: "rgb(var(--muted) / <alpha-value>)",
        border: "rgb(var(--border) / <alpha-value>)",
      },
      fontFamily: {
        "open-sans": ['"Open Sans"', "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [
    plugin(({ addBase }) => {
      addBase({
        ":root": {
          "--primary": toRGB("#44E457"),
          "--bg": toRGB("#FFFFFF"),
          "--fg": toRGB("#0A0A0B"),
          "--muted": toRGB("#F3F4F6"),
          "--border": toRGB("#E5E7EB"),
        },
      });
    }),
  ],
};