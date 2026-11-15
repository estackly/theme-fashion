// Builds theme/assets/theme.css from the classes the theme's files use.
// Run ./build.sh after editing theme/**/*.liquid or theme/assets/theme.js.
module.exports = {
  content: ["./theme/**/*.liquid", "./theme/assets/theme.js"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Jost", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Playfair Display", "ui-serif", "Georgia", "serif"],
      },
    },
  },
  plugins: [require("@tailwindcss/forms"), require("@tailwindcss/typography")],
};
