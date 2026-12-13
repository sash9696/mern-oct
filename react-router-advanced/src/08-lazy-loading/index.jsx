import { Suspense, lazy } from 'react'
import { Link, Route, Routes } from 'react-router'
import { Missing, wait } from '../shared.jsx'

// Declare at module scope to keep the component identity stable.
const Report = lazy(async () => {
  console.info('[React.lazy] requesting report component')
  const [module] = await Promise.all([import('./Report.jsx'), wait(650)])
  return module
})

function ReportPage() {
  return <Suspense fallback={<p role="status">Loading report component…</p>}><Report /></Suspense>
}

export default function Lesson() {
  return (
    <>
      <h1>Lazy loading</h1>
      <nav><Link to="/">Overview</Link><Link to="/report">Open report</Link></nav>
      <Routes>
        <Route index element={<p>The report component is imported when it first renders.</p>} />
        <Route path="report" element={<ReportPage />} />
        <Route path="*" element={<Missing />} />
      </Routes>
    </>
  )
}
