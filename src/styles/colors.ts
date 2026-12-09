import { token } from 'styled-system/tokens'
import type { WineColor } from '../domain/bottle'
import type { DrinkStatus } from '../domain/drinkWindow'

/** Colors applied dynamically (inline styles), so resolved from Panda tokens. */
export const WINE_DOT: Record<WineColor, string> = {
  rouge: token('colors.wine.rouge'),
  blanc: token('colors.wine.blanc'),
  rosé: token('colors.wine.rose'),
  effervescent: token('colors.wine.effervescent'),
  liquoreux: token('colors.wine.liquoreux'),
}

export const STATUS_DOT: Record<DrinkStatus, string> = {
  lastCall: token('colors.status.lastCall'),
  ready: token('colors.status.ready'),
  tooEarly: token('colors.status.tooEarly'),
  past: token('colors.status.past'),
  unknown: token('colors.status.unknown'),
}

export const SLOT_PRIORITY = token('colors.copper')
export const SLOT_EMPTY = token('colors.slot.empty')
export const CREAM = token('colors.cream')
