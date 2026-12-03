/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        coral: {
          50: '#FDF5F2',
          100: '#FCEAE5',
          200: '#FAD5CB',
          300: '#F5B4A3',
          400: '#ED8B74',
          500: '#E26D54',
          DEFAULT: '#E26D54',
          600: '#CF5238',
          700: '#AE4029',
          800: '#8E3624',
          900: '#763123',
        },
        warmcream: {
          50: '#FDFBF8',
          100: '#FAF6F0',
          200: '#F4ECE0',
          300: '#EADCCE',
          DEFAULT: '#FAF6F0',
        },
        porcelain: {
          DEFAULT: '#3F6BC4',
          hover: '#3158A6',
          navy: '#1F3A80',
          deep: '#152857',
        },
        mist: {
          celeste: '#9DB8E8',
          pearl: '#D8D8D6',
        },
        cream: {
          bg: '#EFEDE0',
          dark: '#88867b',
          card: '#FBF9F2',
          surface: '#FAF8F0',
        },
        charcoal: '#1B1B1B',
      },
      fontFamily: {
        signature: ['"Mrs Saint Delafield"', 'cursive'],
        fraunces: ['"Fraunces"', 'serif'],
        cormorant: ['"Cormorant Garamond"', 'serif'],
        jost: ['"Jost"', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        diffuseBlue: '0 8px 30px -4px rgba(63, 107, 196, 0.08), 0 2px 6px -1px rgba(63, 107, 196, 0.04)',
        polaroid: '0 10px 25px -5px rgba(31, 58, 128, 0.1), 0 4px 6px -2px rgba(31, 58, 128, 0.05)',
      },
    },
  },
  plugins: [],
};
