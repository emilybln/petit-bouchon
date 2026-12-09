import { useLiveQuery } from 'dexie-react-hooks'
import { Link } from 'wouter'
import { db } from '../db/db'
import { BottleCard } from '../components/BottleCard'
import { muted, page, title } from '../styles/ui'

export function BottlesPage() {
  const bottles = useLiveQuery(() => db.bottles.orderBy('createdAt').reverse().toArray())

  if (!bottles) return null

  return (
    <div className={page}>
      <h1 className={title}>Vins</h1>
      {bottles.length === 0 ? (
        <p className={muted}>
          Aucune bouteille. <Link href="/bouteilles/nouvelle">En ajouter une</Link>.
        </p>
      ) : (
        bottles.map((bottle) => <BottleCard key={bottle.id} bottle={bottle} />)
      )}
    </div>
  )
}
