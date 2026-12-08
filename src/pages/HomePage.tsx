import styled from '@emotion/styled'
import { useLiveQuery } from 'dexie-react-hooks'
import { Link } from 'wouter'
import { db } from '../db/db'
import { DRINK_STATUS_LABEL, DRINK_STATUS_ORDER, groupByDrinkStatus } from '../domain/drinkWindow'
import { BottleCard } from '../components/BottleCard'
import { Muted, Page, Title } from '../components/ui'

const Section = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space(2)};

  h2 {
    font-size: 1.1rem;
    margin: 0;
  }
`

export function HomePage() {
  const bottles = useLiveQuery(() => db.bottles.filter((b) => b.quantity > 0).toArray())

  if (!bottles) return null

  if (bottles.length === 0) {
    return (
      <Page>
        <Title>Ma cave</Title>
        <Muted>
          Ta cave est vide. <Link href="/bouteilles/nouvelle">Ajoute ta première bouteille</Link>.
        </Muted>
      </Page>
    )
  }

  const groups = groupByDrinkStatus(bottles)

  return (
    <Page>
      <Title>Ma cave</Title>
      {DRINK_STATUS_ORDER.filter((status) => groups[status].length > 0).map((status) => (
        <Section key={status}>
          <h2>
            {DRINK_STATUS_LABEL[status]} ({groups[status].length})
          </h2>
          {groups[status].map((bottle) => (
            <BottleCard key={bottle.id} bottle={bottle} />
          ))}
        </Section>
      ))}
    </Page>
  )
}
