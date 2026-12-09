import type { Bottle } from './bottle'

export type DrinkStatus = 'lastCall' | 'ready' | 'tooEarly' | 'past' | 'unknown'

export const DRINK_STATUS_ORDER: DrinkStatus[] = [
  'lastCall',
  'ready',
  'tooEarly',
  'past',
  'unknown',
]

export const DRINK_STATUS_LABEL: Record<DrinkStatus, string> = {
  lastCall: 'À boire en priorité',
  ready: 'Prêt à boire',
  tooEarly: 'Trop tôt',
  past: 'Fenêtre dépassée',
  unknown: 'Fenêtre non renseignée',
}

/** Number of years before the end of the drinking window from which a bottle becomes a priority. */
export const LAST_CALL_YEARS = 1

export function getDrinkStatus(
  bottle: Pick<Bottle, 'drinkFrom' | 'drinkUntil'>,
  currentYear: number = new Date().getFullYear(),
): DrinkStatus {
  const { drinkFrom, drinkUntil } = bottle
  if (drinkFrom === undefined && drinkUntil === undefined) return 'unknown'
  if (drinkFrom !== undefined && currentYear < drinkFrom) return 'tooEarly'
  if (drinkUntil !== undefined) {
    if (currentYear > drinkUntil) return 'past'
    if (drinkUntil - currentYear <= LAST_CALL_YEARS) return 'lastCall'
  }
  return 'ready'
}

export function groupByDrinkStatus<T extends Pick<Bottle, 'drinkFrom' | 'drinkUntil'>>(
  bottles: T[],
  currentYear?: number,
): Record<DrinkStatus, T[]> {
  const groups: Record<DrinkStatus, T[]> = {
    lastCall: [],
    ready: [],
    tooEarly: [],
    past: [],
    unknown: [],
  }
  for (const b of bottles) groups[getDrinkStatus(b, currentYear)].push(b)
  return groups
}
