/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'media',
  prefix: '',
  mode: 'jit',
  content: [
    "./src/**/*.{html,ts}",
    "./node_modules/flowbite/**/*.js",
    "./node_modules/tw-elements/dist/js/**/*.js"
  ],
  theme: {
    /* colors: {
      'blue': '#1fb6ff',
      'purple': '#7e5bef',
      'pink': '#ff49db',
      'orange': '#ff7849',
      'green': '#13ce66',
      'yellow': '#ffc82c',
      'gray-dark': '#273444',
      'gray': '#8492a6',
      'gray-light': '#d3dce6',
    }, */
    /* fontFamily: {
      sans: ['Graphik', 'sans-serif'],
      serif: ['Merriweather', 'serif'],
    }, */
    extend: {
      lineClamp: {
        7: '7',
        8: '8',
        9: '9',
        10: '10',
      }
    }
  },
  plugins: [
    require('flowbite/plugin')({
      charts: true,
    }),
    require("tw-elements/dist/plugin.cjs"),
    // require('@tailwindcss/line-clamp'),
  ],
}

