import { useLoaderData } from 'react-router'
import { listProjects, requireRole } from './demo.js'

export function loader({ request }) {
  requireRole(request)
  const projects = listProjects()
  console.info('[dashboard reports] loaded')
  return {
    total: projects.length,
    completed: projects.filter(({ status }) => status === 'complete').length,
  }
}

export function Component() {
  const { total, completed } = useLoaderData()
  return <><h3>Reports</h3><p>{completed} of {total} projects complete.</p></>
}
