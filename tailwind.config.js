/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        palette: {
          cream: '#FAF8F5',
          white: '#FFFFFF',
          oatmeal: '#F2EFE9',
          border: '#E5DFD5',
          matcha: '#587B54',
          terracotta: '#A66A46',
          coffee: '#2C2621',
          taupe: '#665E57'
        }
      }
    },
  },
  plugins: [],
};
