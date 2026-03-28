/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./context/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          brown:     "#3D2B1F",
          "brown-dark": "#1A0F08",
          gold:      "#C5A059",
          pink:      "#E8A798",
          cream:     "#FFF9F3",
          tan:       "#D2B48C",
          dark:      "#1A0F08",
        },
      },
      fontFamily: {
        sans:    ["var(--font-dm-sans)", "DM Sans", "system-ui", "sans-serif"],
        display: ["var(--font-outfit)", "Outfit", "Georgia", "serif"],
        outfit:  ["var(--font-outfit)", "Outfit", "Georgia", "serif"],
        inter:   ["var(--font-dm-sans)", "DM Sans", "system-ui", "sans-serif"],
      },
      animation: {
        "fade-up": "fadeUp 0.6s ease-out",
        "fade-in": "fadeIn 0.5s ease-out",
        shimmer:   "shimmer 2s infinite",
      },
      keyframes: {
        fadeUp: {
          "0%":   { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%":   { opacity: "0" },
          "100%": { opacity: "1" },
        },
        shimmer: {
          "0%":   { backgroundPosition: "-1000px 0" },
          "100%": { backgroundPosition: "1000px 0" },
        },
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg, #C5A059 0%, #E8C87A 50%, #C5A059 100%)",
        "cream-gradient": "linear-gradient(180deg, #FFF9F3 0%, #F5E6D0 100%)",
      },
    },
  },
  plugins: [],
};
