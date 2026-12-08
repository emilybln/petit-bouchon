import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useLocation } from 'wouter'
import { db } from '../db/db'
import { WINE_COLORS, bottleSchema, type BottleInput } from '../domain/bottle'
import { toOptionalNumber, toOptionalString } from '../lib/form'
import { Button, Field, FieldError, Form, Row, Title } from '../components/ui'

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
    <Form onSubmit={handleSubmit(onSubmit)} noValidate>
      <Title>Nouvelle bouteille</Title>

      <Field>
        Domaine *
        <input {...register('domain')} autoComplete="off" />
        {errors.domain && <FieldError>{errors.domain.message}</FieldError>}
      </Field>

      <Field>
        Cuvée
        <input {...register('cuvee', optionalText)} autoComplete="off" />
      </Field>

      <Row>
        <Field>
          Appellation
          <input {...register('appellation', optionalText)} autoComplete="off" />
        </Field>
        <Field>
          Région
          <input {...register('region', optionalText)} autoComplete="off" />
        </Field>
      </Row>

      <Row>
        <Field>
          Millésime
          <input type="number" inputMode="numeric" {...register('vintage', optionalNumber)} />
          {errors.vintage && <FieldError>{errors.vintage.message}</FieldError>}
        </Field>
        <Field>
          Couleur
          <select {...register('color')}>
            {WINE_COLORS.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </Field>
      </Row>

      <Row>
        <Field>
          Quantité *
          <input
            type="number"
            inputMode="numeric"
            {...register('quantity', { valueAsNumber: true })}
          />
          {errors.quantity && <FieldError>{errors.quantity.message}</FieldError>}
        </Field>
        <Field>
          Emplacement
          <input {...register('location', optionalText)} placeholder="Ex. casier B3" />
        </Field>
      </Row>

      <Row>
        <Field>
          À boire à partir de
          <input type="number" inputMode="numeric" {...register('drinkFrom', optionalNumber)} />
          {errors.drinkFrom && <FieldError>{errors.drinkFrom.message}</FieldError>}
        </Field>
        <Field>
          Jusqu'à
          <input type="number" inputMode="numeric" {...register('drinkUntil', optionalNumber)} />
          {errors.drinkUntil && <FieldError>{errors.drinkUntil.message}</FieldError>}
        </Field>
      </Row>

      <Field>
        Accords mets-vins
        <textarea rows={3} {...register('pairings', optionalText)} />
      </Field>

      <Button type="submit" disabled={isSubmitting}>
        Enregistrer
      </Button>
    </Form>
  )
}
