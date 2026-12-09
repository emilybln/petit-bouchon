import type { ReactNode } from 'react'
import { Link, useLocation } from 'wouter'
import { css, cva } from 'styled-system/css'
import { CorkLogo } from './CorkLogo'

const shell = css({
  minHeight: '100dvh',
  maxWidth: '640px',
  mx: 'auto',
  px: '2',
  pt: 'calc(16px + env(safe-area-inset-top))',
  pb: 'calc(32px + env(safe-area-inset-bottom))',
})

const header = css({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  mb: '4',
})

const brand = css({
  display: 'flex',
  alignItems: 'center',
  gap: '1',
  textDecoration: 'none',
  fontWeight: '600',
  fontSize: '1.05rem',
})

const navPill = cva({
  base: {
    textDecoration: 'none',
    fontSize: '0.85rem',
    fontWeight: '600',
    px: '2',
    py: '0.5',
    borderRadius: 'pill',
    border: '1px solid',
  },
  variants: {
    active: {
      true: { bg: 'cream', color: 'aubergine.800', borderColor: 'cream' },
      false: { bg: 'transparent', color: 'cream', borderColor: 'border' },
    },
  },
})

const NAV_ITEMS = [
  { href: '/', label: 'Cave' },
  { href: '/bouteilles', label: 'Vins' },
]

export function Layout({ children }: { children: ReactNode }) {
  const [location] = useLocation()
  return (
    <div className={shell}>
      <header className={header}>
        <Link href="/" className={brand}>
          <CorkLogo />
          Petit Bouchon
        </Link>
        <nav className={css({ display: 'flex', gap: '1' })}>
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={navPill({ active: location === item.href })}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </header>
      <main>{children}</main>
    </div>
  )
}
