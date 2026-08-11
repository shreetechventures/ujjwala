/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: "#1F3864", dark: "#142746", light: "#31548b", pale: "#edf2f9" },
        steel: "#595959",
        orange: { DEFAULT: "#C55A11", dark: "#9e470c", light: "#f5e2d5" },
        whatsapp: "#25D366",
        mist: "#f5f7fa",
        line: "#dbe2ea",
        ink: "#27313d",
      },
      fontFamily: { sans: ["Inter", "sans-serif"] },
    },
  },
  plugins: [],
};
