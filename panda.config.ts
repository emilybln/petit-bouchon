import { defineConfig } from '@pandacss/dev'

export default defineConfig({
  presets: ['@pandacss/preset-base'],
  preflight: true,
  include: ['./src/**/*.{ts,tsx}'],
  exclude: [],
  outdir: 'styled-system',
  jsxFramework: 'react',

  theme: {
    tokens: {
      colors: {
        aubergine: {
          950: { value: '#140b11' },
          900: { value: '#1e1018' },
          800: { value: '#2c0f1d' },
        },
        plum: { value: '#4a1530' },
        cream: { value: '#f4efe4' },
        gold: { value: '#c9a24a' },
        copper: { value: '#d9662f' },
        wine: {
          rouge: { value: '#8e2a4f' },
          blanc: { value: '#f1d68e' },
          rose: { value: '#f0a8bc' },
          effervescent: { value: '#f3e7b3' },
          liquoreux: { value: '#e9a03b' },
        },
        slot: {
          empty: { value: 'rgba(255, 255, 255, 0.08)' },
        },
        status: {
          lastCall: { value: '#d9662f' },
          ready: { value: '#7fc99a' },
          tooEarly: { value: '#8fb4ff' },
          past: { value: '#b8adb2' },
          unknown: { value: '#d6cfc8' },
        },
      },
      // 8px grid: 1 = 8px, 0.5 = 4px for fine adjustments.
      spacing: {
        '0': { value: '0' },
        '0.5': { value: '4px' },
        '1': { value: '8px' },
        '1.5': { value: '12px' },
        '2': { value: '16px' },
        '3': { value: '24px' },
        '4': { value: '32px' },
        '5': { value: '40px' },
        '6': { value: '48px' },
      },
      radii: {
        sm: { value: '8px' },
        md: { value: '16px' },
        pill: { value: '999px' },
      },
      fonts: {
        body: {
          value: 'system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", sans-serif',
        },
      },
    },
    semanticTokens: {
      colors: {
        bg: { value: '{colors.aubergine.950}' },
        fg: {
          DEFAULT: { value: '#ffffff' },
          muted: { value: '#b8adb2' },
        },
        border: { value: 'rgba(255, 255, 255, 0.3)' },
        surface: { value: '#fffaf3' },
        ink: {
          DEFAULT: { value: '{colors.aubergine.800}' },
          muted: { value: '#6b5a5f' },
          border: { value: '#e8dfd6' },
        },
        rack: {
          DEFAULT: { value: '{colors.aubergine.900}' },
          border: { value: 'rgba(255, 255, 255, 0.08)' },
        },
        danger: { value: '#ffb4a8' },
      },
    },
  },

  globalCss: {
    body: {
      minHeight: '100dvh',
      fontFamily: 'body',
      color: 'fg',
      backgroundColor: 'bg',
      backgroundImage:
        'radial-gradient(120% 70% at 100% 0%, var(--colors-plum) 0%, var(--colors-aubergine-950) 65%)',
      backgroundRepeat: 'no-repeat',
      WebkitFontSmoothing: 'antialiased',
    },
    a: { color: 'inherit' },
  },
})
