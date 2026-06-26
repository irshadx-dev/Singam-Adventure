/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        shell: "#fbf7ef",
        mist: "#eef7f5",
        terracotta: "#c95831",
        ember: "#8f341f",
        pool: "#1b9fc4",
        lagoon: "#0d6f7f",
        jungle: "#163f32",
        palm: "#28654d",
        ink: "#17231f"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
        display: ["var(--font-playfair)", "Georgia", "serif"]
      },
      boxShadow: {
        resort: "0 24px 70px rgba(22, 63, 50, 0.14)",
        lift: "0 18px 45px rgba(23, 35, 31, 0.12)"
      },
      borderRadius: {
        resort: "1.5rem"
      }
    }
  },
  plugins: []
};
