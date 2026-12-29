/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './*.{ts,tsx}',
    './hooks/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './pages/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        main: {
          bg: '#FBF8F3', // Light Warm Ivory (밝고 따뜻한 아이보리)
          bgAlt: '#F6F2EA', // Deep Ivory (차분한 배경)
          section: '#F4EFE6', // Soft Beige Section
          sectionAlt: '#EBE5DB', // Muted Beige
          point: '#CBB48A', // Champagne Gold
          pointDeep: '#8F754D', // Deep Champagne Bronze (WCAG AA on ivory)
          button: '#E8DCC8', // Soft Beige Button Base
          buttonHover: '#D6C3A1', // Champagne Hover
          text: '#3A2F2A', // Deep Warm Brown
          textLight: '#665A53', // Refined Muted Brown (WCAG AA on beige)
          border: '#E6DFCF', // Soft Border
        },
      },
      fontFamily: {
        sans: ['"Noto Sans KR"', 'sans-serif'],
        serif: ['"Noto Serif KR"', 'serif'],
      },
      keyframes: {
        'answer-in': {
          from: { opacity: '0', transform: 'translateY(-4px)' },
        },
      },
      animation: {
        'answer-in': 'answer-in 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
      },
      boxShadow: {
        warm: '0 10px 30px -10px rgba(168, 144, 104, 0.15)',
        gold: '0 4px 20px -4px rgba(203, 180, 138, 0.25)',
      },
    },
  },
  plugins: [],
};
