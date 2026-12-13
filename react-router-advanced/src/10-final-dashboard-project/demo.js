import { redirect } from 'react-router'

const sessionKey = 'router-lab-dashboard'
const projects = [
  { id: 'routing', title: 'Routing workshop', status: 'active' },
  { id: 'hooks', title: 'Hooks refresher', status: 'complete' },
]

// Client-only fixtures. Every protected loader and action checks its own
// access because matched loaders can run in parallel and actions run separately.
export function demoRole() {
  const role = sessionStorage.getItem(sessionKey)
  return role === 'member' || role === 'admin' ? role : null
}

export function setDemoRole(role) {
  if (role) sessionStorage.setItem(sessionKey, role)
  else sessionStorage.removeItem(sessionKey)
}

export function requireRole(request, requiredRole) {
  const role = demoRole()
  if (!role) {
    const url = new URL(request.url)
    throw redirect(`/login?next=${encodeURIComponent(url.pathname + url.search)}`)
  }
  if (requiredRole && role !== requiredRole) {
    throw new Response('Admin role required', { status: 403 })
  }
  return role
}

export function listProjects() {
  return [...projects]
}

export function createProject(title) {
  projects.push({ id: crypto.randomUUID(), title, status: 'active' })
}
