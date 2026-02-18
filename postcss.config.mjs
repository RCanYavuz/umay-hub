/** @type {import('postcss-load-config').Config} */
const config = {
  plugins: {
    tailwindcss: {},  // <-- Burası eskiden @tailwindcss/postcss idi, şimdi böyle olmalı
    autoprefixer: {},
  },
};

export default config;