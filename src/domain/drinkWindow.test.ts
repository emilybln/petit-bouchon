import { describe, expect, it } from 'vitest'
import { getDrinkStatus, groupByDrinkStatus } from './drinkWindow'

const YEAR = 2026

describe('getDrinkStatus', () => {
  it('renvoie unknown sans fenêtre de garde', () => {
    expect(getDrinkStatus({}, YEAR)).toBe('unknown')
  })

  it('renvoie tooEarly avant le début de la fenêtre', () => {
    expect(getDrinkStatus({ drinkFrom: 2028, drinkUntil: 2035 }, YEAR)).toBe('tooEarly')
  })

  it('renvoie ready au milieu de la fenêtre', () => {
    expect(getDrinkStatus({ drinkFrom: 2024, drinkUntil: 2032 }, YEAR)).toBe('ready')
  })

  it('renvoie lastCall à un an ou moins de la fin', () => {
    expect(getDrinkStatus({ drinkFrom: 2020, drinkUntil: 2027 }, YEAR)).toBe('lastCall')
    expect(getDrinkStatus({ drinkUntil: 2026 }, YEAR)).toBe('lastCall')
  })

  it('renvoie past après la fin de la fenêtre', () => {
    expect(getDrinkStatus({ drinkFrom: 2015, drinkUntil: 2024 }, YEAR)).toBe('past')
  })

  it('gère une fenêtre ouverte (début seul)', () => {
    expect(getDrinkStatus({ drinkFrom: 2025 }, YEAR)).toBe('ready')
  })
})

describe('groupByDrinkStatus', () => {
  it('répartit les bouteilles par statut', () => {
    const groups = groupByDrinkStatus([{ drinkFrom: 2030 }, { drinkUntil: 2026 }, {}], YEAR)
    expect(groups.tooEarly).toHaveLength(1)
    expect(groups.lastCall).toHaveLength(1)
    expect(groups.unknown).toHaveLength(1)
    expect(groups.ready).toHaveLength(0)
  })
})
