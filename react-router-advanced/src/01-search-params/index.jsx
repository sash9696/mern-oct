import { Link, Route, Routes, useSearchParams } from 'react-router'
import { Missing } from '../shared.jsx'

const products = ['Laptop', 'Headphones', 'Keyboard', 'USB hub']

function Products() {
  const [params, setParams] = useSearchParams()
  const query = params.get('q') ?? ''
  const sort = params.get('sort') === 'desc' ? 'desc' : 'asc'
  const matches = products
    .filter((name) => name.toLowerCase().includes(query.trim().toLowerCase()))
    .sort((first, second) => sort === 'asc' ? first.localeCompare(second) : second.localeCompare(first))

  function update(key, value, replace) {
    // Clone before editing so other query keys survive the navigation.
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    console.info('[search]', next.toString())
    setParams(next, { replace })
  }

  // search - true
  // sorting -false

  return (
    <>
      <h1>Search parameters</h1>
      <div className="controls">
        <label>Search <input value={query} onChange={(event) => update('q', event.target.value, true)} /></label>
        <label>Sort <select value={sort} onChange={(event) => update('sort', event.target.value, false)}>
          <option value="asc">A to Z</option><option value="desc">Z to A</option>
        </select></label>
        <Link to="/">Clear filters</Link>
      </div>
      {matches.length ? <ul>{matches.map((name) => <li key={name}>{name}</li>)}</ul> : <p>No products match.</p>}
    </>
  )
}

export default function Lesson() {
  return <Routes><Route index element={<Products />} /><Route path="*" element={<Missing />} /></Routes>
}
