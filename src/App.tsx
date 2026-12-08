import { Route, Switch } from 'wouter'
import { Layout } from './components/Layout'
import { HomePage } from './pages/HomePage'
import { BottlesPage } from './pages/BottlesPage'
import { BottleFormPage } from './pages/BottleFormPage'
import { BottleDetailPage } from './pages/BottleDetailPage'

export function App() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={HomePage} />
        <Route path="/bouteilles" component={BottlesPage} />
        <Route path="/bouteilles/nouvelle" component={BottleFormPage} />
        <Route path="/bouteilles/:id">
          {(params) => <BottleDetailPage id={Number(params.id)} />}
        </Route>
        <Route>Page introuvable</Route>
      </Switch>
    </Layout>
  )
}
