/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        chinese: ['CHN Types', 'serif'],
        'chinese-handwritten': ['Ma Shan Zheng', 'serif'],
        'chinese-zhi': ['Zhi Mang Xing', 'serif'],
        'chinese-liu': ['Liu Jian Mao Cao', 'serif'],
        // Old Newspaper Types has no Chinese: Chinese text in it is drawn in
        // CHN Types.
        newspaper: ['Old Newspaper Types', 'CHN Types', 'serif'],
        noto: ['Noto Serif SC', 'serif'],
        fell: ['IM Fell English', 'serif'],
      },
      cursor: {
        left: `url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="%23000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>') 12 12, w-resize`,
        right: `url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="%23000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>') 12 12, e-resize`,
      },
    },
  },
  plugins: [],
};
