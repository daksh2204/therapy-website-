import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#F6F8F6',
          100: '#E8EDE8',
          200: '#D1DDD1',
          300: '#B5CABA',
          400: '#9AB8A3',
          500: '#7FA68C',
          600: '#6A8F77',
          700: '#567862',
          800: '#42604D',
          900: '#2E4838',
        },
        secondary: {
          50: '#FAFAF8',
          100: '#F5F5F0',
          200: '#EBEBDF',
          300: '#E0E0D4',
          400: '#D6D6CA',
          500: '#C7C7BB',
          600: '#B3B3A7',
          700: '#9A9A8E',
          800: '#7F7F73',
          900: '#65655A',
        },
        accent: {
          50: '#F9F8F7',
          100: '#F0EEEC',
          200: '#E1DDD9',
          300: '#D2CCC6',
          400: '#C3BBB3',
          500: '#B4AAA0',
          600: '#9A9088',
          700: '#807670',
          800: '#665C58',
          900: '#4C4240',
        },
        neutral: {
          50: '#FAFAFA',
          100: '#F5F5F5',
          200: '#E8E8E8',
          300: '#D4D4D4',
          400: '#A3A3A3',
          500: '#737373',
          600: '#525252',
          700: '#3D3D3D',
          800: '#2A2A2A',
          900: '#1A1A1A',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['Cormorant', 'Georgia', 'serif'],
      },
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1.5' }],
        'sm': ['0.875rem', { lineHeight: '1.6' }],
        'base': ['1rem', { lineHeight: '1.75' }],
        'lg': ['1.125rem', { lineHeight: '1.75' }],
        'xl': ['1.25rem', { lineHeight: '1.75' }],
        '2xl': ['1.5rem', { lineHeight: '1.5' }],
        '3xl': ['1.875rem', { lineHeight: '1.4' }],
        '4xl': ['2.25rem', { lineHeight: '1.3' }],
        '5xl': ['3rem', { lineHeight: '1.2' }],
        '6xl': ['3.75rem', { lineHeight: '1.1' }],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '26': '6.5rem',
        '30': '7.5rem',
      },
      maxWidth: {
        'container': '1280px',
        'narrow': '960px',
        'text': '720px',
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
      },
      boxShadow: {
        'soft': '0 2px 8px rgba(0, 0, 0, 0.06)',
        'md': '0 4px 12px rgba(0, 0, 0, 0.08)',
        'lg': '0 8px 24px rgba(0, 0, 0, 0.1)',
      },
    },
  },
  plugins: [],
};

export default config;
