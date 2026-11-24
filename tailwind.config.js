import colors from 'tailwindcss/colors';

/**
 * Two-colour system: ink (the title colour) + stone (the serif accent colour),
 * each with its light/dark steps, on the paper background.
 *
 * - `slate` is the ink family: warm stone greys for 50–700 and the original
 *   ink for 800–950, so headings keep their colour and body greys turn warm.
 * - Every chromatic palette (emerald, rose, violet, blue, amber…) is mapped to
 *   stone, so no other hue can appear even if a class still names one.
 */
const ink = {
  ...colors.stone,
  800: colors.slate[800],
  900: colors.slate[900],
  950: colors.slate[950],
};

const accent = colors.stone;

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      inherit: 'inherit',
      black: colors.black,
      white: colors.white,
      slate: ink,
      gray: ink,
      zinc: ink,
      neutral: ink,
      stone: accent,
      red: accent,
      orange: accent,
      amber: accent,
      yellow: accent,
      lime: accent,
      green: accent,
      emerald: accent,
      teal: accent,
      cyan: accent,
      sky: accent,
      blue: accent,
      indigo: accent,
      violet: accent,
      purple: accent,
      fuchsia: accent,
      pink: accent,
      rose: accent,
    },
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
};
