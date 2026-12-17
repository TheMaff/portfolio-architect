/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-dark': '#0f172a',
        'brand-accent': '#3b82f6',
        // Warm accent for the invitation to get in touch, not for decoration.
        'brand-signal': { DEFAULT: '#f4cb72', hover: '#ffdb8e', ink: '#17130c' },
      },
    },
  },
  plugins: [],
}