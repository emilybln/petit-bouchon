import { useLiveQuery } from 'dexie-react-hooks'
import { Link } from 'wouter'
import { db } from '../db/db'
import { BottleCard } from '../components/BottleCard'
import { Muted, Page, Title } from '../components/ui'

export function BottlesPage() {
  const bottles = useLiveQuery(() => db.bottles.orderBy('createdAt').reverse().toArray())

  if (!bottles) return null

  return (
    <Page>
      <Title>Bouteilles</Title>
      {bottles.length === 0 ? (
        <Muted>
          Aucune bouteille. <Link href="/bouteilles/nouvelle">En ajouter une</Link>.
        </Muted>
      ) : (
        bottles.map((bottle) => <BottleCard key={bottle.id} bottle={bottle} />)
      )}
    </Page>
  )
}
