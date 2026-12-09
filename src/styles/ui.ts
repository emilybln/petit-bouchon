import { css, cva } from 'styled-system/css'

/** Styles shared across pages. Tokens (colors, 8px grid) live in panda.config.ts. */

export const page = css({ display: 'flex', flexDirection: 'column', gap: '3' })

export const form = css({ display: 'flex', flexDirection: 'column', gap: '2' })

export const title = css({
  fontSize: '2.75rem',
  fontWeight: '600',
  letterSpacing: '-0.04em',
  lineHeight: '1',
})

/** Secondary text: adapts automatically when placed inside a light `card`. */
export const muted = css({ color: 'var(--muted, var(--colors-fg-muted))' })

export const card = css({
  '--muted': 'var(--colors-ink-muted)',
  bg: 'surface',
  color: 'ink',
  borderRadius: 'md',
  p: '2',
})

export const row = css({ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2' })

export const field = css({
  display: 'flex',
  flexDirection: 'column',
  gap: '1',
  fontSize: '0.9rem',
  '& input, & select, & textarea': {
    p: '1',
    border: '1px solid',
    borderColor: 'ink.border',
    borderRadius: 'sm',
    bg: 'surface',
    color: 'ink',
  },
})

export const fieldError = css({ color: 'danger', fontSize: '0.8rem' })

export const button = cva({
  base: {
    display: 'inline-block',
    textAlign: 'center',
    textDecoration: 'none',
    cursor: 'pointer',
    fontWeight: '600',
    borderRadius: 'pill',
    border: '1px solid',
    px: '3',
    py: '1.5',
    _disabled: { opacity: 0.5, cursor: 'default' },
  },
  variants: {
    variant: {
      solid: { bg: 'cream', color: 'aubergine.800', borderColor: 'cream' },
      outline: { bg: 'transparent', color: 'cream', borderColor: 'border' },
    },
  },
  defaultVariants: { variant: 'solid' },
})
