import type { Bottle, WineColor } from './bottle'
import { getDrinkStatus } from './drinkWindow'

/** Number of columns in the rack shown on the home page. */
export const CELLAR_COLUMNS = 8
/** Minimum number of slots shown, even when the cellar is almost empty. */
export const CELLAR_MIN_SLOTS = 24

export type CellarSlot =
  { kind: 'bottle'; bottleId: number; color: WineColor; priority: boolean } | { kind: 'empty' }

/**
 * Turns bottles into rack slots: one dot per bottle in stock (priority bottles first),
 * padded with empty slots up to a full row.
 */
export function buildCellarSlots(
  bottles: Pick<Bottle, 'id' | 'color' | 'quantity' | 'drinkFrom' | 'drinkUntil'>[],
  currentYear?: number,
): CellarSlot[] {
  const filled: CellarSlot[] = bottles
    .flatMap((b) => {
      const priority = getDrinkStatus(b, currentYear) === 'lastCall'
      return Array.from({ length: b.quantity }, () => ({
        kind: 'bottle' as const,
        bottleId: b.id,
        color: b.color,
        priority,
      }))
    })
    .sort((a, b) => Number(b.priority) - Number(a.priority))

  const capacity = Math.max(
    CELLAR_MIN_SLOTS,
    Math.ceil(filled.length / CELLAR_COLUMNS) * CELLAR_COLUMNS,
  )
  const empties: CellarSlot[] = Array.from({ length: capacity - filled.length }, () => ({
    kind: 'empty',
  }))
  return [...filled, ...empties]
}

export type CellarStats = {
  totalBottles: number
  references: number
  lastCall: number
  ready: number
  aging: number
}

/** Counts bottles (not references) by status for the home page summary. */
export function getCellarStats(
  bottles: Pick<Bottle, 'quantity' | 'drinkFrom' | 'drinkUntil'>[],
  currentYear?: number,
): CellarStats {
  const stats: CellarStats = { totalBottles: 0, references: 0, lastCall: 0, ready: 0, aging: 0 }
  for (const b of bottles) {
    if (b.quantity <= 0) continue
    stats.totalBottles += b.quantity
    stats.references += 1
    const status = getDrinkStatus(b, currentYear)
    if (status === 'lastCall') stats.lastCall += b.quantity
    else if (status === 'ready') stats.ready += b.quantity
    else if (status === 'tooEarly') stats.aging += b.quantity
  }
  return stats
}
