/** Colors and fonts from our Week 05 style guide */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: '#2D5BD3', dark: '#1F45A8', soft: '#E9EFFC', selected: '#F3F6FD' },
        navy: { DEFAULT: '#1E2A44', line: '#34425F' },
        ink: { DEFAULT: '#18202F', 2: '#3A4456', muted: '#5A6474' },
        page: '#F5F6F8',
        segment: '#F0F2F5',
        neutral: '#EEF0F3',
        avatar: '#DDE3EE',
        line: { DEFAULT: '#E1E4EA', input: '#C9CFD9' },
        success: { DEFAULT: '#11704A', soft: '#E6F4EE' },
        danger: { DEFAULT: '#B42318', soft: '#FDECEA', line: '#E8B4AE' },
        warning: { DEFAULT: '#8A4B08', soft: '#FDF0DD' },
        panel: { text: '#C9D2E3', light: '#E3E8F1', muted: '#A9B4C8', dot: '#7EA2F2', link: '#D5DCE8' },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
