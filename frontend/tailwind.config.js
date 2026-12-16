/** @type {import('tailwindcss').Config} */
module.exports = {
  blocklist: ["overline"],
  darkMode: ["class"],
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      colors: {
        cream: '#F7F1E5',
        parchment: '#EFE6D3',
        card: '#FFFDF8',
        ink: '#2B1A0C',
        walnut: '#1E1108',
        cocoa: '#4A2E17',
        saffron: {
          DEFAULT: '#C2610F',
          deep: '#8E2F14',
          bright: '#E07B24',
        },
        amber: {
          glow: '#E9A13B',
        },
        gold: '#B98A2F',
        sage: '#6B6B45',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        popover: 'hsl(var(--popover))',
        muted: 'hsl(var(--muted))',
        accent: 'hsl(var(--accent))',
        destructive: 'hsl(var(--destructive))',
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)'
      },
      keyframes: {
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' }
        }
      },
      animation: {
        marquee: 'marquee 38s linear infinite'
      }
    }
  },
  plugins: [require("tailwindcss-animate")],
};
