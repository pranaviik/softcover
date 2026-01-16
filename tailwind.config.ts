import type { Config } from "tailwindcss"

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
  extend: {
    colors: {
      bg: "#E8D1A7",
      text: "#442D1C",
      muted: "#9D9167",
      primary: "#743014",
      accent: "#84592B",
    },
  },
},
  plugins: [],
}

export default config
