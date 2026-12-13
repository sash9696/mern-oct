import { Link, Outlet, useNavigation } from 'react-router'
import { Missing, RouteProblem, wait } from '../shared.jsx'

function Layout() {
  const { state } = useNavigation()
  return (
    <>
      <h1>Route code splitting</h1>
      <nav><Link to="/">Overview</Link><Link to="/analytics">Open analytics</Link></nav>
      {state === 'loading' && <p role="status">Loading analytics route…</p>}
      <Outlet />
    </>
  )
}

export const routes = [{
  path: '/',
  Component: Layout,
  ErrorBoundary: RouteProblem,
  HydrateFallback: () => <p role="status">Loading analytics route…</p>,
  children: [
    { index: true, element: <p>Open the Network panel before visiting analytics.</p> },
    {
      // Matching keys are eager. The matched route supplies code on demand.
      path: 'analytics',
      lazy: async () => {
        console.info('[route.lazy] requesting analytics module')
        const [module] = await Promise.all([import('./analytics.jsx'), wait(650)])
        return module
      },
    },
    { path: '*', Component: Missing },
  ],
}]
