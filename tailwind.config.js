/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        "main-color-1": "#0f252a",
        "main-color-2": "#ffb606",
        "main-color-3": "#eff6f8",
      },
      backgroundImage: {
        hero: "url('/src/assets/images/Home1/hero-bg.avif')",
        
      },

      boxShadow: {
        boxShadow: "0 0 40px #bde1e8",
        cardShadow: "0 0 5px #f2f0f0",
      },
    },
  },
  plugins: [],
};
