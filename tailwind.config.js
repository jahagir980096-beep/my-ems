export default {
  content: ['./index.html', './public/**/*.js', './src/renderer/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          'Inter',
          'Segoe UI',
          'Noto Sans Devanagari',
          'Nirmala UI',
          'Mangal',
          'Noto Sans',
          'system-ui',
          'sans-serif',
        ],
        urdu: [
          'Noto Nastaliq Urdu',
          'Jameel Noori Nastaleeq',
          'Noto Sans Arabic',
          'Tahoma',
          'Arial',
          'sans-serif',
        ],
      },
    },
  },
  plugins: [],
};
