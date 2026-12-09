import { useLiveQuery } from 'dexie-react-hooks'
import { Link } from 'wouter'
import { css, cva } from 'styled-system/css'
import { db } from '../db/db'
import { buildCellarSlots, getCellarStats } from '../domain/cellar'
import { CellarGrid } from '../components/CellarGrid'
import { button, muted, page, title } from '../styles/ui'

/** Wine-label style list: LABEL ……… number. */
const labelRow = cva({
  base: {
    display: 'flex',
    alignItems: 'baseline',
    gap: '1',
    '& dt': {
      fontSize: '0.7rem',
      fontWeight: '600',
      textTransform: 'uppercase',
      letterSpacing: '0.14em',
      color: 'gold',
    },
    '&::after': {
      content: '""',
      order: 1,
      flex: 1,
      borderBottom: '1px dotted',
      borderColor: 'gold',
      opacity: 0.5,
    },
    '& dd': {
      order: 2,
      fontSize: '1.25rem',
      fontWeight: '600',
      fontVariantNumeric: 'tabular-nums',
      color: 'fg',
    },
  },
  variants: {
    highlight: { true: { '& dd': { color: 'copper' } } },
  },
})

const plural = (n: number, word: string) => `${n} ${word}${n > 1 ? 's' : ''}`

export function HomePage() {
  const bottles = useLiveQuery(() => db.bottles.toArray())

  if (!bottles) return null

  const stats = getCellarStats(bottles)
  const slots = buildCellarSlots(bottles.filter((b) => b.quantity > 0))

  return (
    <div className={page}>
      <div className={css({ display: 'flex', flexDirection: 'column', gap: '0.5' })}>
        <h1 className={title}>Ma cave</h1>
        <p className={muted}>
          {stats.totalBottles === 0
            ? 'Ta cave est vide pour le moment.'
            : `${plural(stats.totalBottles, 'bouteille')} · ${plural(stats.references, 'référence')}`}
        </p>
      </div>

      <CellarGrid slots={slots} />

      <dl className={css({ display: 'flex', flexDirection: 'column', gap: '1' })}>
        <div className={labelRow({ highlight: true })}>
          <dt>À boire asap</dt>
          <dd>{stats.lastCall}</dd>
        </div>
        <div className={labelRow()}>
          <dt>Prêtes à deguster</dt>
          <dd>{stats.ready}</dd>
        </div>
        <div className={labelRow()}>
          <dt>En garde</dt>
          <dd>{stats.aging}</dd>
        </div>
      </dl>

      <Link
        href="/bouteilles/nouvelle"
        className={`${button()} ${css({ alignSelf: 'center', px: '4' })}`}
      >
        + Ajouter un vin
      </Link>
    </div>
  )
}
