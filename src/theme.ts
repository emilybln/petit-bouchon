export const theme = {
  colors: {
    background: '#faf7f2',
    surface: '#ffffff',
    text: '#2a1a1f',
    muted: '#7a6a6f',
    border: '#e8dfd6',
    primary: '#6d1a36',
    primaryText: '#ffffff',
    danger: '#b3261e',
    status: {
      lastCall: '#c2410c',
      ready: '#15803d',
      tooEarly: '#1d4ed8',
      past: '#7a6a6f',
      unknown: '#a8a29e',
    },
  },
  radius: { sm: '6px', md: '12px' },
  space: (n: number) => `${n * 4}px`,
  font: {
    body: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
  },
} as const

export type AppTheme = typeof theme
