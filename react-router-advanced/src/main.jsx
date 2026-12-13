import { createRoot } from 'react-dom/client'
import { BrowserRouter, createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import './style.css'

const lessons = [
  '01-search-params',
  '02-protected-routes',
  '03-authentication',
  '04-role-based-authorization',
  '05-data-router',
  '06-loaders',
  '07-actions',
  '08-lazy-loading',
  '09-code-splitting',
  '10-final-dashboard-project',
]

// The launcher loads only the selected lesson. Inside a lesson, its own router
// controls navigation. Ordinary anchors switch between independent lessons.
const entries = import.meta.glob('./*/index.jsx')
const slug = window.location.pathname.split('/')[1]
const load = entries[`./${slug}/index.jsx`]
const root = createRoot(document.getElementById('root'))

function Catalog() {
  return (
    <>
      <h1>React Router Lab</h1>
      {slug && <p>Lesson not found. Choose a lesson below.</p>}
      <ol>
        {lessons.map((lesson) => (
          <li key={lesson}><a href={`/${lesson}/`}>{lesson.slice(3).replaceAll('-', ' ')}</a></li>
        ))}
      </ol>
    </>
  )
}

async function startLesson() {
  const { default: Lesson, routes } = await load()
  const basename = `/${slug}`
  const content = routes
    ? <RouterProvider router={createBrowserRouter(routes, { basename })} />
    : <BrowserRouter basename={basename}><Lesson /></BrowserRouter>
  root.render(<><header><a href="/">← All lessons</a></header><main>{content}</main></>)
}

if (load) {
  startLesson().catch((error) => {
    console.error(error)
    root.render(<main><p role="alert">Could not load this lesson.</p><a href="/">All lessons</a></main>)
  })
} else {
  root.render(<main><Catalog /></main>)
}
