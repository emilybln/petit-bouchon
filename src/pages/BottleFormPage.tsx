import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useLocation } from 'wouter'
import { db } from '../db/db'
import { WINE_COLORS, bottleSchema, type BottleInput } from '../domain/bottle'
import { toOptionalNumber, toOptionalString } from '../lib/form'
import { button, field, fieldError, form, row, title } from '../styles/ui'

const optionalText = { setValueAs: toOptionalString }
const optionalNumber = { setValueAs: toOptionalNumber }

export function BottleFormPage() {
  const [, navigate] = useLocation()
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<BottleInput>({
    resolver: zodResolver(bottleSchema),
    defaultValues: { color: 'rouge', quantity: 1 },
  })

  const onSubmit = async (values: BottleInput) => {
    const id = await db.bottles.add({ ...values, createdAt: new Date().toISOString() })
    navigate(`/bouteilles/${id}`)
  }

  return (
    <form className={form} onSubmit={handleSubmit(onSubmit)} noValidate>
      <h1 className={title}>Nouvelle bouteille</h1>

      <label className={field}>
        Domaine *
        <input {...register('domain')} autoComplete="off" />
        {errors.domain && <span className={fieldError}>{errors.domain.message}</span>}
      </label>

      <label className={field}>
        Cuvée
        <input {...register('cuvee', optionalText)} autoComplete="off" />
      </label>

      <div className={row}>
        <label className={field}>
          Appellation
          <input {...register('appellation', optionalText)} autoComplete="off" />
        </label>
        <label className={field}>
          Région
          <input {...register('region', optionalText)} autoComplete="off" />
        </label>
      </div>

      <div className={row}>
        <label className={field}>
          Millésime
          <input type="number" inputMode="numeric" {...register('vintage', optionalNumber)} />
          {errors.vintage && <span className={fieldError}>{errors.vintage.message}</span>}
        </label>
        <label className={field}>
          Couleur
          <select {...register('color')}>
            {WINE_COLORS.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className={row}>
        <label className={field}>
          Quantité *
          <input
            type="number"
            inputMode="numeric"
            {...register('quantity', { valueAsNumber: true })}
          />
          {errors.quantity && <span className={fieldError}>{errors.quantity.message}</span>}
        </label>
        <label className={field}>
          Emplacement
          <input {...register('location', optionalText)} placeholder="Ex. casier B3" />
        </label>
      </div>

      <div className={row}>
        <label className={field}>
          À boire à partir de
          <input type="number" inputMode="numeric" {...register('drinkFrom', optionalNumber)} />
          {errors.drinkFrom && <span className={fieldError}>{errors.drinkFrom.message}</span>}
        </label>
        <label className={field}>
          Jusqu'à
          <input type="number" inputMode="numeric" {...register('drinkUntil', optionalNumber)} />
          {errors.drinkUntil && <span className={fieldError}>{errors.drinkUntil.message}</span>}
        </label>
      </div>

      <label className={field}>
        Accords mets-vins
        <textarea rows={3} {...register('pairings', optionalText)} />
      </label>

      <button className={button()} type="submit" disabled={isSubmitting}>
        Enregistrer
      </button>
    </form>
  )
}
