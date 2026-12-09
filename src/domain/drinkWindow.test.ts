import { describe, expect, it } from 'vitest'
import { getDrinkStatus, groupByDrinkStatus } from './drinkWindow'

const YEAR = 2026

describe('getDrinkStatus', () => {
  it('returns unknown without a drinking window', () => {
    expect(getDrinkStatus({}, YEAR)).toBe('unknown')
  })

  it('returns tooEarly before the window starts', () => {
    expect(getDrinkStatus({ drinkFrom: 2028, drinkUntil: 2035 }, YEAR)).toBe('tooEarly')
  })

  it('returns ready within the window', () => {
    expect(getDrinkStatus({ drinkFrom: 2024, drinkUntil: 2032 }, YEAR)).toBe('ready')
  })

  it('returns lastCall one year or less before the end', () => {
    expect(getDrinkStatus({ drinkFrom: 2020, drinkUntil: 2027 }, YEAR)).toBe('lastCall')
    expect(getDrinkStatus({ drinkUntil: 2026 }, YEAR)).toBe('lastCall')
  })

  it('returns past after the window ends', () => {
    expect(getDrinkStatus({ drinkFrom: 2015, drinkUntil: 2024 }, YEAR)).toBe('past')
  })

  it('handles an open-ended window (start only)', () => {
    expect(getDrinkStatus({ drinkFrom: 2025 }, YEAR)).toBe('ready')
  })
})

describe('groupByDrinkStatus', () => {
  it('groups bottles by status', () => {
    const groups = groupByDrinkStatus([{ drinkFrom: 2030 }, { drinkUntil: 2026 }, {}], YEAR)
    expect(groups.tooEarly).toHaveLength(1)
    expect(groups.lastCall).toHaveLength(1)
    expect(groups.unknown).toHaveLength(1)
    expect(groups.ready).toHaveLength(0)
  })
})
