import { Link, Outlet, useLoaderData, useNavigation } from 'react-router'
import { Missing, RouteProblem, wait } from '../shared.jsx'

async function productLoader({ params, request }) {
  console.info('[loader] reading product', params.id)
  // A real fetch would receive { signal: request.signal } too.
  await wait(700, request.signal)
  if (params.id !== '101') throw new Response('Product not found', { status: 404 })
  return { id: params.id, name: 'Laptop' }
}

function Layout() {
  const { state } = useNavigation()
  return (
    <>
      <h1>Loaders</h1>
      <nav><Link to="/">Overview</Link><Link to="/products/101">Laptop</Link><Link to="/products/999">Missing product</Link></nav>
      {state === 'loading' && <p role="status">Loading product…</p>}
      <Outlet />
    </>
  )
}

function Product() {
  const product = useLoaderData()
  return <h2>{product.name} (#{product.id})</h2>
}

export const routes = [{
  path: '/',
  Component: Layout,
  HydrateFallback: () => <p role="status">Loading product…</p>,
  children: [
    { index: true, element: <p>Open a product to run its route loader.</p> },
    { path: 'products/:id', loader: productLoader, Component: Product, ErrorBoundary: RouteProblem },
    { path: '*', Component: Missing },
  ],
}]
