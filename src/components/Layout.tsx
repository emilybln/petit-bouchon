import styled from '@emotion/styled'
import type { ReactNode } from 'react'
import { Link, useLocation } from 'wouter'

const Shell = styled.div`
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
`

const Main = styled.main`
  flex: 1;
  width: 100%;
  max-width: 640px;
  margin: 0 auto;
  padding: ${({ theme }) => theme.space(4)};
  padding-bottom: calc(80px + env(safe-area-inset-bottom));
`

const Nav = styled.nav`
  position: fixed;
  inset: auto 0 0 0;
  display: flex;
  justify-content: space-around;
  padding: ${({ theme }) => theme.space(3)};
  padding-bottom: calc(${({ theme }) => theme.space(3)} + env(safe-area-inset-bottom));
  background: ${({ theme }) => theme.colors.surface};
  border-top: 1px solid ${({ theme }) => theme.colors.border};
`

const NavLink = styled(Link)<{ active: boolean }>`
  text-decoration: none;
  font-weight: ${({ active }) => (active ? 600 : 400)};
  color: ${({ theme, active }) => (active ? theme.colors.primary : theme.colors.muted)};
`

const NAV_ITEMS = [
  { href: '/', label: 'Accueil' },
  { href: '/bouteilles', label: 'Bouteilles' },
  { href: '/bouteilles/nouvelle', label: 'Ajouter' },
]

export function Layout({ children }: { children: ReactNode }) {
  const [location] = useLocation()
  return (
    <Shell>
      <Main>{children}</Main>
      <Nav>
        {NAV_ITEMS.map((item) => (
          <NavLink key={item.href} href={item.href} active={location === item.href}>
            {item.label}
          </NavLink>
        ))}
      </Nav>
    </Shell>
  )
}
