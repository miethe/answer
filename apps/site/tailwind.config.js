/**
 * Tailwind CSS configuration for the MeatyPrompts architecture viewer.  The
 * content paths cover all TypeScript and JavaScript files within the app
 * directory as well as any shared components.  Customisation of the theme
 * can be done here to adjust colours, fonts and spacing to suit your needs.
 */
module.exports = {
  content: [
    './app/**/*.{ts,tsx,js,jsx}',
    './components/**/*.{ts,tsx,js,jsx}',
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};