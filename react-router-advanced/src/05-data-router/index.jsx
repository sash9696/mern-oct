import { Link, NavLink, Outlet, useParams } from 'react-router'
import { Missing, RouteProblem } from '../shared.jsx'

function Layout() {
  return (
    <>
      <h1>Data router</h1>
      <nav><NavLink to="/" end>Overview</NavLink><NavLink to="/projects">Projects</NavLink></nav>
      <Outlet />
    </>
  )
}

function Projects() {
  return <>
  <h2>Projects</h2>
  <Link to="alpha">Open Alpha</Link>
  <br></br>
  <Link to="beta">Open Beta</Link>
  <Outlet /></>
}

function Project() {
  const { projectId } = useParams()
  console.info('[project] matched', projectId)
  return <p>Project ID: {projectId}</p>
}

// The launcher passes this tree to createBrowserRouter outside the React render.
export const routes = [{
  path: '/',
  Component: Layout,
  ErrorBoundary: RouteProblem,
  children: [
    { index: true, element: <p>Explore index, layout and dynamic routes.</p> },
    { path: 'projects', Component: Projects, children: [{ path: ':projectId', Component: Project }] },
    { path: '*', Component: Missing },
  ],
}]


// Layout - /

//   index route - /

//   Projects - /projects

//     Project - /projects/:projectId


// Missing

// Unmatched routes