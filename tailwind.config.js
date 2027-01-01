const token = (name) => `rgb(var(--${name}) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      // Backed by the CSS variables in src/index.css, so `.dark` swaps the whole site.
      colors: {
        ink: token('ink'),
        card: token('card'),
        fg: token('fg'),
        muted: token('muted'),
        line: token('line'),
        accent: token('accent'),
      },
      fontFamily: {
        display: ['"Barlow Condensed"', '"Arial Narrow"', 'sans-serif'],
        body: ['B612', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        fillCup: { from: { transform: 'scaleY(0)' }, to: { transform: 'scaleY(1)' } },
        steamRise: {
          '0%': { transform: 'translateY(0)', opacity: '0.5' },
          '100%': { transform: 'translateY(-18px)', opacity: '0' },
        },
        // A projected slide resolving from the lamp upwards.
        project: {
          from: { opacity: '0', clipPath: 'inset(100% 0 0 0)' },
          to: { opacity: '1', clipPath: 'inset(0 0 0 0)' },
        },
      },
      animation: {
        fillCup: 'fillCup 1.4s ease-out both',
        steamRise: 'steamRise 2s ease-out infinite',
        project: 'project .5s cubic-bezier(.22,1,.36,1) both',
      },
    },
  },
  plugins: [
    ({ addVariant }) => {
      // Room to pin the projects section to the screen.
      addVariant('tall', '@media (min-height: 640px), (min-width: 1024px) and (min-height: 500px)');
      // Room for the hero's words beside the name: desktops, and phones on their side.
      addVariant('wide', '@media (min-width: 1024px), (orientation: landscape) and (max-height: 500px)');
    },
  ],
};
