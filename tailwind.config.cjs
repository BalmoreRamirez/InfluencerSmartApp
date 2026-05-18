module.exports = {
  content: ["./index.html", "./src/**/*.{vue,ts}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Manrope"]
      },
      colors: {
        brand: {
          canvas: "#0B0C10",
          primary: "#2646E1",
          accent: "#D34E61",
          warn: "#EDA323",
          success: "#5FB180",
          ink: "#17181C",
          sky: "#86B5F6",
          mist: "#C4CADF"
        }
      },
      boxShadow: {
        glass: "0 24px 60px rgba(5, 7, 12, 0.55)",
        glow: "0 0 40px rgba(38, 70, 225, 0.35)",
        glowAccent: "0 0 40px rgba(211, 78, 97, 0.35)"
      }
    }
  },
  plugins: []
};

