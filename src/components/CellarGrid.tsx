import type { CSSProperties } from 'react'
import { Link } from 'wouter'
import { css } from 'styled-system/css'
import { CELLAR_COLUMNS, type CellarSlot } from '../domain/cellar'
import { SLOT_EMPTY, SLOT_PRIORITY, WINE_DOT } from '../styles/colors'

const rack = css({
  bg: 'rack',
  border: '1px solid',
  borderColor: 'rack.border',
  borderRadius: 'md',
  p: '2',
})

const grid = css({ display: 'grid', gap: '1' })

const dot = css({ display: 'block', aspectRatio: '1', borderRadius: '50%' })

const legend = css({
  display: 'flex',
  flexWrap: 'wrap',
  columnGap: '2',
  rowGap: '1',
  mt: '2',
  fontSize: '0.7rem',
  color: 'fg.muted',
  '& span::before': {
    content: '""',
    display: 'inline-block',
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    mr: '0.5',
    bg: 'var(--dot)',
  },
})

const fillFor = (slot: CellarSlot) => {
  if (slot.kind === 'empty') return SLOT_EMPTY
  if (slot.priority) return SLOT_PRIORITY
  return WINE_DOT[slot.color]
}

const legendDot = (color: string) => ({ '--dot': color }) as CSSProperties

export function CellarGrid({ slots }: { slots: CellarSlot[] }) {
  return (
    <div className={rack}>
      <div
        className={grid}
        style={{ gridTemplateColumns: `repeat(${CELLAR_COLUMNS}, 1fr)` }}
        role="img"
        aria-label="Vue de la cave, une pastille par bouteille"
      >
        {slots.map((slot, i) =>
          slot.kind === 'bottle' ? (
            <Link key={i} href={`/bouteilles/${slot.bottleId}`}>
              <span className={dot} style={{ background: fillFor(slot) }} />
            </Link>
          ) : (
            <span key={i} className={dot} style={{ background: fillFor(slot) }} />
          ),
        )}
      </div>
      <div className={legend}>
        <span style={legendDot(WINE_DOT.rouge)}>Rouge</span>
        <span style={legendDot(WINE_DOT.blanc)}>Blanc</span>
        <span style={legendDot(WINE_DOT['rosé'])}>Rosé</span>
        <span style={legendDot(SLOT_PRIORITY)}>Priorité</span>
        <span style={legendDot(SLOT_EMPTY)}>Vide</span>
      </div>
    </div>
  )
}
