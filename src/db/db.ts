import Dexie, { type EntityTable } from 'dexie'
import type { Bottle, Tasting } from '../domain/bottle'

export const db = new Dexie('cave') as Dexie & {
  bottles: EntityTable<Bottle, 'id'>
  tastings: EntityTable<Tasting, 'id'>
}

// Toute évolution du schéma = nouvelle version (db.version(2)...), ne jamais modifier une version existante.
db.version(1).stores({
  bottles: '++id, color, vintage, drinkFrom, drinkUntil, createdAt',
  tastings: '++id, bottleId, date',
})
