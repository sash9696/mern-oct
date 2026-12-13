import { useLoaderData } from 'react-router'

// These named exports become properties on the matched route object.
export function loader() {
  console.info('[analytics loader] returning data')
  return { visits: 42 }
}

export function Component() {
  const { visits } = useLoaderData()
  return <><h2>Analytics</h2><p>Demo visits: {visits}</p></>
}
