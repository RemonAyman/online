import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          50: '#fbf8eb',
          100: '#f5efcd',
          200: '#ebde9b',
          300: '#dec663',
          400: '#d4af37', // Primary Gold (Metallic)
          500: '#b89228',
          600: '#a1781e',
          700: '#825c19',
          800: '#6b4a1a',
          900: '#583d1b',
          950: '#32200b',
        },
        dark: {
          900: '#0f0f0f', // Deep background
          800: '#1a1a1a', // Card background
          700: '#2a2a2a', // Hower state
        }
      },
      fontFamily: {
        sans: ['var(--font-cairo)', 'sans-serif'], // Cairo is great for Arabic
      },
    },
  },
  plugins: [],
};
export default config;
