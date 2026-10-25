/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        paper: {
          cream: '#F4F0E6',
          warm: '#F7F4EC',
          card: '#FDFBF7',
          border: '#D7E5F3',
        },
        celeste: {
          50: '#F0F6FC',
          100: '#E2EEFA',
          200: '#CBE2F7',
          300: '#ADD3F2',
          400: '#8AC1ED',
          500: '#64AEE7',
          wash: 'rgba(188, 213, 241, 0.45)',
          deep: '#3A82C7',
        },
        cobalt: {
          500: '#346DB7',
          600: '#28559A',
          700: '#1E3F73',
          800: '#162C50',
          900: '#111F36',
          ink: '#0E192B',
        },
        silver: {
          light: '#E5ECF4',
          DEFAULT: '#CAD6E3',
          dark: '#9BB0C4',
        },
        theme: {
          primary: 'var(--color-primary)',
          'primary-hover': 'var(--color-primary-hover, var(--color-primary))',
          secondary: 'var(--color-secondary)',
          accent: 'var(--color-accent)',
          background: 'var(--color-background)',
          surface: 'var(--color-surface)',
          'text-main': 'var(--color-text-main)',
          'text-muted': 'var(--color-text-muted)',
          border: 'var(--color-border)',
        },
      },
      fontFamily: {
        signature: ['"Mrs Saint Delafield"', 'cursive'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        poster: ['Archivo', 'system-ui', '-apple-system', 'sans-serif'],
        heading: ['var(--font-heading)', 'serif'],
        body: ['var(--font-body)', 'sans-serif'],
        script: ['var(--font-script)', 'cursive'],
      },
      boxShadow: {
        artisan: '0 4px 25px -4px rgba(40, 85, 154, 0.08), 0 1px 3px 0 rgba(40, 85, 154, 0.04)',
        paperCard: '0 8px 30px -6px rgba(30, 63, 115, 0.07), 0 0 0 1px rgba(188, 213, 241, 0.45)',
        halo: '0 0 35px 5px rgba(173, 211, 242, 0.35)',
      },
    },
  },
  plugins: [],
};

