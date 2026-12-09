import Dexie, { type EntityTable } from 'dexie'
import type { Bottle, Tasting } from '../domain/bottle'

export const db = new Dexie('petit-bouchon') as Dexie & {
  bottles: EntityTable<Bottle, 'id'>
  tastings: EntityTable<Tasting, 'id'>
}

// Any schema change = a new version (db.version(2)...); never modify an existing version.
db.version(1).stores({
  bottles: '++id, color, vintage, drinkFrom, drinkUntil, createdAt',
  tastings: '++id, bottleId, date',
})
