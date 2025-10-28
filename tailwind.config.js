/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#1565C0",
          light: "#1E88E5",
        },
        background: {
          light: "#F9FAFB",
          dark: "#101922",
        },
        surface: {
          light: "#FFFFFF",
          dark: "#1A242E",
        },
        text: {
          primary: {
            light: "#1E1E1E",
            dark: "#F9FAFB",
          },
          secondary: {
            light: "#6B7280",
            dark: "#9CA3AF",
          },
        },
        "border-color": {
          light: "#E5E7EB",
          dark: "#374151",
        },
        success: "#10B981",
        danger: "#EF4444",
      },
      fontFamily: {
        display: ["Manrope", "sans-serif"],
      },
      borderRadius: {
        DEFAULT: "0.5rem",
        lg: "1rem",
        xl: "1.5rem",
        full: "9999px",
      },
      boxShadow: {
        soft: "0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -2px rgba(0, 0, 0, 0.05)",
      },
    },
  },
  plugins: [
    require("@tailwindcss/forms"),
  ],
};
