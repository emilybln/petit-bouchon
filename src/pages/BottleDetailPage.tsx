import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '../db/db'
import { DRINK_STATUS_LABEL, getDrinkStatus } from '../domain/drinkWindow'
import { Button, Card, Muted, Page, Title } from '../components/ui'

export function BottleDetailPage({ id }: { id: number }) {
  // `null` = chargé mais introuvable, `undefined` = en cours de chargement
  const bottle = useLiveQuery(async () => (await db.bottles.get(id)) ?? null, [id])

  if (bottle === undefined) return null
  if (bottle === null) return <Muted>Bouteille introuvable.</Muted>

  const status = getDrinkStatus(bottle)

  const openOne = () => db.bottles.update(id, { quantity: Math.max(0, bottle.quantity - 1) })

  return (
    <Page>
      <Title>
        {bottle.domain}
        {bottle.cuvee ? ` – ${bottle.cuvee}` : ''}
      </Title>
      <Muted>
        {[bottle.appellation, bottle.region, bottle.vintage, bottle.color]
          .filter(Boolean)
          .join(' · ')}
      </Muted>

      <Card>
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
      </Card>

      <Button onClick={openOne} disabled={bottle.quantity === 0}>
        J'en ai ouvert une
      </Button>

      {/* TODO MVP : notes de dégustation (table `tastings`) */}
    </Page>
  )
}
