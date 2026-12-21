/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: 'var(--paper)',
          elevated: 'var(--paper-elevated)',
          muted: 'var(--paper-muted)',
          ink: 'var(--paper-ink)',
          secondary: 'var(--paper-ink-secondary)',
          'ink-muted': 'var(--paper-ink-muted)',
          border: 'var(--paper-border)',
        },
        charcoal: {
          DEFAULT: 'var(--charcoal)',
          surface: 'var(--charcoal-surface)',
          elevated: 'var(--charcoal-elevated)',
          ink: 'var(--charcoal-ink)',
          secondary: 'var(--charcoal-ink-secondary)',
          'ink-muted': 'var(--charcoal-ink-muted)',
          border: 'var(--charcoal-border)',
        },
        bg: {
          DEFAULT: 'var(--bg-primary)',
          surface: 'var(--bg-surface)',
          elevated: 'var(--bg-elevated)',
          glass: 'var(--bg-glass)',
        },
        border: {
          subtle: 'var(--border-subtle)',
          strong: 'var(--border-strong)',
        },
        text: {
          primary: 'var(--text-primary)',
          secondary: 'var(--text-secondary)',
          muted: 'var(--text-muted)',
        },
        accent: {
          DEFAULT: 'var(--accent)',
          rgb: 'var(--accent-rgb)',
          soft: 'var(--accent-soft)',
          border: 'var(--accent-border)',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      borderRadius: {
        panel: '10px',
        control: '6px',
      },
      boxShadow: {
        panel: '0 0 0 1px var(--border-subtle), 0 18px 42px -22px rgba(0, 0, 0, 0.72)',
        dock: '0 10px 30px -10px rgba(0, 0, 0, 0.45), 0 0 0 1px rgba(255, 255, 255, 0.12)',
        accent: '0 0 0 1px var(--accent-border), 0 0 28px -10px var(--accent-soft)',
      },
      transitionTimingFunction: {
        precision: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
