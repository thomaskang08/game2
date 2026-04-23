/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        chinese: ['CHN Types', 'serif'],
        'chinese-handwritten': ['Ma Shan Zheng', 'serif'],
        'chinese-zhi': ['Zhi Mang Xing', 'serif'],
        newspaper: ['Old Newspaper Types', 'serif'],
        noto: ['Noto Serif SC', 'serif'],
        fell: ['IM Fell English', 'serif'],
      },
    },
  },
  plugins: [],
};
