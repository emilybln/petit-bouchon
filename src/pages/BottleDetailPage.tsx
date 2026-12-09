import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '../db/db'
import { DRINK_STATUS_LABEL, getDrinkStatus } from '../domain/drinkWindow'
import { button, card, muted, page, title } from '../styles/ui'

export function BottleDetailPage({ id }: { id: number }) {
  // `null` = loaded but not found, `undefined` = still loading
  const bottle = useLiveQuery(async () => (await db.bottles.get(id)) ?? null, [id])

  if (bottle === undefined) return null
  if (bottle === null) return <p className={muted}>Bouteille introuvable.</p>

  const status = getDrinkStatus(bottle)

  const openOne = () => db.bottles.update(id, { quantity: Math.max(0, bottle.quantity - 1) })

  return (
    <div className={page}>
      <h1 className={title}>
        {bottle.domain}
        {bottle.cuvee ? ` – ${bottle.cuvee}` : ''}
      </h1>
      <p className={muted}>
        {[bottle.appellation, bottle.region, bottle.vintage, bottle.color]
          .filter(Boolean)
          .join(' · ')}
      </p>

      <div className={card}>
        <p>
          <strong>{DRINK_STATUS_LABEL[status]}</strong>
          {(bottle.drinkFrom !== undefined || bottle.drinkUntil !== undefined) &&
            ` (garde ${bottle.drinkFrom ?? '?'} – ${bottle.drinkUntil ?? '?'})`}
        </p>
        <p>
          En stock : {bottle.quantity}
          {bottle.location ? ` · ${bottle.location}` : ''}
        </p>
        {bottle.pairings && <p>Accords : {bottle.pairings}</p>}
      </div>

      <button className={button()} onClick={openOne} disabled={bottle.quantity === 0}>
        J'en ai ouvert une
      </button>

      {/* TODO MVP: tasting notes (`tastings` table) */}
    </div>
  )
}
