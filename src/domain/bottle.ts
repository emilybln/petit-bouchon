import { z } from 'zod'

export const WINE_COLORS = ['rouge', 'blanc', 'rosé', 'effervescent', 'liquoreux'] as const
export type WineColor = (typeof WINE_COLORS)[number]

const year = z.number().int().min(1900).max(2100)

export const bottleSchema = z
  .object({
    domain: z.string().trim().min(1, 'Le domaine est requis'),
    cuvee: z.string().trim().optional(),
    appellation: z.string().trim().optional(),
    region: z.string().trim().optional(),
    vintage: year.optional(),
    color: z.enum(WINE_COLORS),
    quantity: z.number().int().min(0, 'Quantité invalide'),
    location: z.string().trim().optional(),
    drinkFrom: year.optional(),
    drinkUntil: year.optional(),
    pairings: z.string().trim().optional(),
  })
  .refine(
    (b) => b.drinkFrom === undefined || b.drinkUntil === undefined || b.drinkFrom <= b.drinkUntil,
    { message: 'La fin de garde doit être après le début', path: ['drinkUntil'] },
  )

export type BottleInput = z.infer<typeof bottleSchema>

export type Bottle = BottleInput & {
  id: number
  createdAt: string
}

export const tastingSchema = z.object({
  bottleId: z.number().int(),
  date: z.string().min(1),
  rating: z.number().min(0).max(5),
  notes: z.string().trim().optional(),
  occasion: z.string().trim().optional(),
})

export type TastingInput = z.infer<typeof tastingSchema>

export type Tasting = TastingInput & { id: number }
