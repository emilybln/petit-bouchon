import { Link } from 'wouter'
import { css } from 'styled-system/css'
import type { Bottle } from '../domain/bottle'
import { DRINK_STATUS_LABEL, getDrinkStatus } from '../domain/drinkWindow'
import { STATUS_DOT } from '../styles/colors'
import { card, muted } from '../styles/ui'

const header = css({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'flex-start',
  gap: '1',
})

const statusDot = css({
  display: 'inline-block',
  width: '10px',
  height: '10px',
  borderRadius: '50%',
  mr: '1',
})

export function BottleCard({ bottle }: { bottle: Bottle }) {
  const status = getDrinkStatus(bottle)
  const subtitle = [bottle.appellation, bottle.vintage, bottle.color].filter(Boolean).join(' · ')
  const hasWindow = bottle.drinkFrom !== undefined || bottle.drinkUntil !== undefined

  return (
    <Link
      href={`/bouteilles/${bottle.id}`}
      className={css({ display: 'block', textDecoration: 'none' })}
    >
      <div className={card}>
        <div className={header}>
          <div>
            <strong>
              <span
                className={statusDot}
                style={{ background: STATUS_DOT[status] }}
                title={DRINK_STATUS_LABEL[status]}
              />
              {bottle.domain}
              {bottle.cuvee ? ` – ${bottle.cuvee}` : ''}
            </strong>
            {subtitle && <p className={muted}>{subtitle}</p>}
            {hasWindow && (
              <p className={muted}>
                Garde : {bottle.drinkFrom ?? '?'} – {bottle.drinkUntil ?? '?'}
              </p>
            )}
          </div>
          <p className={muted}>×{bottle.quantity}</p>
        </div>
      </div>
    </Link>
  )
}
