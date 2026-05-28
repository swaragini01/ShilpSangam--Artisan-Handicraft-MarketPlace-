/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        terracotta: "#A0522D",
        beige: "#F5E6D3",
        charcoal: "#F5E6D3",
        brown: "#3E2723",
        ivory: "#FAF7F0",
        olive: "#6B8E23",
        indigo: "#264653",
        mustard: "#E9C46A",
        ink: "#3E2723",
        panel: "#FFFDF8",
        copper: "#B46A3C",
        gold: "#E9C46A",
        sand: "#B89472",
        smoke: "#7A6758"
      },
      fontFamily: {
        sans: ["Poppins", "Inter", "ui-sans-serif", "system-ui"],
        display: ["Playfair Display", "Cormorant Garamond", "serif"]
      },
      boxShadow: {
        glow: "0 24px 80px rgba(160, 82, 45, 0.2)",
        soft: "0 18px 50px rgba(62, 39, 35, 0.12)"
      }
    }
  },
  plugins: []
};
