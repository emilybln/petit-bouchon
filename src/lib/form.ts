/** Convertit la valeur d'un <input type="number"> en number, ou undefined si vide. */
export function toOptionalNumber(value: unknown): number | undefined {
  if (value === '' || value === null || value === undefined) return undefined
  const n = Number(value)
  return Number.isNaN(n) ? undefined : n
}

/** Convertit une chaîne vide en undefined (champs texte optionnels). */
export function toOptionalString(value: unknown): string | undefined {
  return typeof value === 'string' && value.trim() !== '' ? value : undefined
}
