import { describe, expect, it } from 'vitest'
import { CELLAR_COLUMNS, CELLAR_MIN_SLOTS, buildCellarSlots, getCellarStats } from './cellar'

const YEAR = 2026

describe('buildCellarSlots', () => {
  it('shows at least CELLAR_MIN_SLOTS empty slots for an empty cellar', () => {
    const slots = buildCellarSlots([], YEAR)
    expect(slots).toHaveLength(CELLAR_MIN_SLOTS)
    expect(slots.every((s) => s.kind === 'empty')).toBe(true)
  })

  it('creates one dot per bottle and puts priority bottles first', () => {
    const slots = buildCellarSlots(
      [
        { id: 1, color: 'rouge', quantity: 2, drinkFrom: 2030 },
        { id: 2, color: 'blanc', quantity: 1, drinkUntil: 2026 },
      ],
      YEAR,
    )
    expect(slots[0]).toEqual({ kind: 'bottle', bottleId: 2, color: 'blanc', priority: true })
    expect(slots.filter((s) => s.kind === 'bottle')).toHaveLength(3)
  })

  it('pads up to a full row beyond the minimum', () => {
    const slots = buildCellarSlots([{ id: 1, color: 'rouge', quantity: 25 }], YEAR)
    expect(slots).toHaveLength(32)
    expect(slots.length % CELLAR_COLUMNS).toBe(0)
  })
})

describe('getCellarStats', () => {
  it('counts bottles by status, ignoring zero stock', () => {
    const stats = getCellarStats(
      [
        { quantity: 3, drinkUntil: 2026 },
        { quantity: 2, drinkFrom: 2024, drinkUntil: 2032 },
        { quantity: 4, drinkFrom: 2030 },
        { quantity: 0, drinkFrom: 2020 },
      ],
      YEAR,
    )
    expect(stats).toEqual({ totalBottles: 9, references: 3, lastCall: 3, ready: 2, aging: 4 })
  })
})
