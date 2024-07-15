/** @type {import('tailwindcss').Config} */

const colors = require('tailwindcss/colors');

module.exports = {
  darkMode: 'class',
  content: [
    './src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}',
    './node_modules/flowbite/**/*.js'
  ],
  plugins: [
    require('flowbite/plugin')
  ],
  theme: {
    colors: {
      current: 'currentColor',
      transparent: 'transparent',
      white: '#ffffff',
      primary: colors.stone,
    },
    fontFamily: {
      sans: ['Playfair Display', 'David Libre', 'sans-serif'],
      secondary: ['Playfair Display', 'Playfair Display'],
      inter: ['sans-serif'],
    },
    fontSize: {
      xs: ['0.875rem', '1.25rem'],
      sm: ['1rem', '1.75rem'],
      base: ['1.125rem', '2rem'],
      lg: ['1.25rem', '2.125rem'],
      'xl': ['1.5rem', '2rem'],
      '2xl': ['1.875rem', '2.375rem'],
      '3xl': ['2.25rem', '2.75rem'],
      '4xl': ['3rem', '3.5rem'],
      '5xl': ['3.75rem', '4.25rem'],
      '6xl': ['4.5rem', '5rem']
    },
    extend: {
      aspectRatio: {
        '4/3': '4 / 3',
        '16/10': '16 / 10',
        '2373/982': '2373 / 982',
      },
    }
  },
};
