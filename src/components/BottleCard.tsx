import styled from '@emotion/styled'
import { useTheme } from '@emotion/react'
import { Link } from 'wouter'
import type { Bottle } from '../domain/bottle'
import { DRINK_STATUS_LABEL, getDrinkStatus } from '../domain/drinkWindow'
import { Card, Muted } from './ui'

const CardLink = styled(Link)`
  text-decoration: none;
  display: block;
`

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: ${({ theme }) => theme.space(2)};
`

const StatusDot = styled.span<{ color: string }>`
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  margin-right: ${({ theme }) => theme.space(2)};
  background: ${({ color }) => color};
`

export function BottleCard({ bottle }: { bottle: Bottle }) {
  const theme = useTheme()
  const status = getDrinkStatus(bottle)
  const subtitle = [bottle.appellation, bottle.vintage, bottle.color].filter(Boolean).join(' · ')
  const hasWindow = bottle.drinkFrom !== undefined || bottle.drinkUntil !== undefined

  return (
    <CardLink href={`/bouteilles/${bottle.id}`}>
      <Card>
        <Header>
          <div>
            <strong>
              <StatusDot color={theme.colors.status[status]} title={DRINK_STATUS_LABEL[status]} />
              {bottle.domain}
              {bottle.cuvee ? ` – ${bottle.cuvee}` : ''}
            </strong>
            {subtitle && <Muted>{subtitle}</Muted>}
            {hasWindow && (
              <Muted>
                Garde : {bottle.drinkFrom ?? '?'} – {bottle.drinkUntil ?? '?'}
              </Muted>
            )}
          </div>
          <Muted>×{bottle.quantity}</Muted>
        </Header>
      </Card>
    </CardLink>
  )
}
