import {
  Form, Link, NavLink, Outlet, data, redirect, useActionData,
  useLoaderData, useNavigation, useSearchParams,
} from 'react-router'
import { Missing, RouteProblem, demoWarning, wait } from '../shared.jsx'
import { createProject, demoRole, listProjects, requireRole, setDemoRole } from './demo.js'

const slug = '/10-final-dashboard-project'

function Root() {
  return <><h1>Course dashboard</h1><p>{demoWarning}</p><Outlet /></>
}

function Login() {
  const result = useActionData()
  const busy = useNavigation().state !== 'idle'

  return (
    <>
      <h2>Choose a demo role</h2>
      <Form method="post">
        <button disabled={busy} name="role" value="member">Sign in as member</button>
        <button disabled={busy} name="role" value="admin">Sign in as admin</button>
      </Form>
      {result?.error && <p role="alert">{result.error}</p>}
    </>
  )
}

async function loginAction({ request }) {
  const role = (await request.formData()).get('role')
  if (role !== 'member' && role !== 'admin') {
    return data({ error: 'Choose a demo role.' }, { status: 400 })
  }

  // Accept only known dashboard paths. Never redirect to arbitrary input.
  const next = new URL(request.url).searchParams.get('next') ?? ''
  const path = next.slice(slug.length).split('?')[0]
  const allowedPaths = ['/dashboard', '/dashboard/', '/dashboard/projects', '/dashboard/reports', '/dashboard/admin']
  const target = next.startsWith(slug + '/') && allowedPaths.includes(path)
    ? next.slice(slug.length)
    : '/dashboard'
  setDemoRole(role)
  console.info('[dashboard login]', role)
  return redirect(target)
}

function Dashboard() {
  const { role } = useLoaderData()
  const busy = useNavigation().state !== 'idle'
  return (
    <>
      <h2>Dashboard</h2>
      <p>Signed in as {role}.</p>
      <nav>
        <NavLink to="/dashboard" end>Overview</NavLink>
        <NavLink to="projects">Projects</NavLink>
        <NavLink to="reports">Reports</NavLink>
        {role === 'admin' && <NavLink to="admin">Admin</NavLink>}
      </nav>
      <Form method="post" action="/logout"><button disabled={busy}>Sign out</button></Form>
      {busy && <p role="status">Working…</p>}
      <Outlet />
    </>
  )
}

function projectsLoader({ request }) {
  requireRole(request)
  const status = new URL(request.url).searchParams.get('status')
  const projects = listProjects()
  console.info('[dashboard projects] filter', status ?? 'all')
  return status === 'active' || status === 'complete'
    ? projects.filter((project) => project.status === status)
    : projects
}

async function addProject({ request }) {
  requireRole(request, 'admin')
  const title = String((await request.formData()).get('title') ?? '').trim()
  if (!title || title.length > 60) {
    return data({ error: 'Enter a project name between 1 and 60 characters.' }, { status: 400 })
  }

  await wait(500, request.signal)
  requireRole(request, 'admin')
  createProject(title)
  console.info('[dashboard action] created', title)
  return redirect('/dashboard/projects')
}

function Projects() {
  const projects = useLoaderData()
  const [params, setParams] = useSearchParams()
  const status = params.get('status')
  const filter = status === 'active' || status === 'complete' ? status : ''

  function changeFilter(event) {
    const value = event.target.value
    const next = new URLSearchParams(params)
    if (value) next.set('status', value)
    else next.delete('status')
    setParams(next)
  }

  return (
    <>
      <h3>Projects</h3>
      <label>Status <select value={filter} onChange={changeFilter}>
        <option value="">All</option><option value="active">Active</option><option value="complete">Complete</option>
      </select></label>
      {projects.length
        ? <ul>{projects.map(({ id, title, status }) => <li key={id}>{title} ({status})</li>)}</ul>
        : <p>No projects match.</p>}
    </>
  )
}

function Admin() {
  const result = useActionData()
  const busy = useNavigation().state !== 'idle'

  return (
    <>
      <h3>Admin</h3>
      <Form method="post">
        <label>Project name <input name="title" maxLength={60} /></label>
        <button disabled={busy}>Create project</button>
      </Form>
      {result?.error && <p role="alert">{result.error}</p>}
    </>
  )
}

function logoutAction() {
  setDemoRole(null)
  console.info('[dashboard logout]')
  return redirect('/login')
}

export const routes = [{
  path: '/',
  Component: Root,
  ErrorBoundary: RouteProblem,
  HydrateFallback: () => <p role="status">Opening dashboard…</p>,
  children: [
    { index: true, element: <Link to="/dashboard">Open dashboard</Link> },
    { path: 'login', action: loginAction, Component: Login },
    {
      path: 'logout',
      loader: () => redirect(demoRole() ? '/dashboard' : '/login'),
      action: logoutAction,
    },
    {
      path: 'dashboard',
      loader: ({ request }) => ({ role: requireRole(request) }),
      Component: Dashboard,
      children: [
        { index: true, element: <p>Review projects, open reports, or create a project as admin.</p> },
        { path: 'projects', loader: projectsLoader, Component: Projects, ErrorBoundary: RouteProblem },
        { path: 'reports', lazy: () => import('./reports.jsx'), ErrorBoundary: RouteProblem },
        {
          path: 'admin',
          loader: ({ request }) => requireRole(request, 'admin'),
          action: addProject,
          Component: Admin,
          ErrorBoundary: RouteProblem,
        },
      ],
    },
    { path: '*', Component: Missing },
  ],
}]
