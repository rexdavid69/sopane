/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './resources/**/*.blade.php',
    './resources/**/*.js',
    './resources/**/*.ts',
    './resources/**/*.jsx',
    './resources/**/*.tsx',
  ],
  theme: {
    extend: {
      colors: {
        primary: 'var(--primary)',             // brand main color
        secondary: 'var(--secondary)',         // brand accent
        parchment: 'var(--parchment)',         // light background
        skyBlueLight: 'var(--sky-blue-light)', // secondary bg
        background: 'var(--background)',       // default background
        foreground: 'var(--foreground)',       // default text
        mutedForeground: 'var(--muted-foreground)', // text-muted
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'fade-out': {
          '0%': { opacity: 1 },
          '100%': { opacity: 0 },
        },
      },
      animation: {
        marquee: 'marquee 40s linear infinite',
        'fade-out': 'fade-out 1s ease-in-out',
      },
    },
  },
  plugins: [],
  darkMode: 'class', // make sure dark mode works
};