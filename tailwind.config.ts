import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        apple: {
          black: '#1d1d1f',
          gray: '#86868b',
          lightgray: '#f5f5f7',
          white: '#ffffff',
        },
      },
      fontFamily: {
        sans: ['SF Pro Display', 'Helvetica Neue', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;