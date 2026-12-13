# React Router v7 teaching lab

Use Node 20.19+ on the Node 20 line, or Node 22.12+. From this folder:

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. Choose **02 protected routes** to pick up where class left off, or use **01 search params** as a recap. Each link opens a separate lesson with a shareable URL. Lesson source and its walkthrough live together under `src/`.

This course uses one JavaScript Vite project and one lockfile, matching the repo's React exercises. The launcher selects a lesson by its first URL segment and gives it its own router and basename. Lessons 01–04 and 08 use declarative routing. Lessons 05–07 and 09–10 use Data mode. Inside lessons, `Link` and `NavLink` navigate without a document reload. The lesson chooser uses ordinary links to start a fresh app instance.

| Lesson | Goal |
| --- | --- |
| [01 Search parameters](src/01-search-params/README.md) | Filter and sort using the URL |
| [02 Protected routes](src/02-protected-routes/README.md) | Build a pathless guard and return after login |
| [03 Authentication](src/03-authentication/README.md) | Model credentials, errors, persistence and logout |
| [04 Role-based authorization](src/04-role-based-authorization/README.md) | Compare guest, member and admin access |
| [05 Data router](src/05-data-router/README.md) | Read a route-object tree and nested outlets |
| [06 Loaders](src/06-loaders/README.md) | Load route data, show pending state and handle 404 |
| [07 Actions](src/07-actions/README.md) | Submit a form, validate and revalidate |
| [08 Lazy loading](src/08-lazy-loading/README.md) | Load a React component with Suspense |
| [09 Code splitting](src/09-code-splitting/README.md) | Split a route module and inspect the JS request |
| [10 Final dashboard](src/10-final-dashboard-project/README.md) | Combine nested routes, auth, loaders, actions and lazy reports |

For each class, predict the URL and rendered UI, run the walkthrough with DevTools open, pause at the checkpoint, then give students the assignment. The console messages are intentional.

```sh
npm run build
npm run preview
```

Use the production preview for chunk checks. The build writes `dist/.vite/manifest.json`. If you host the build elsewhere, serve `dist/` at the site root and rewrite application URLs to `index.html` so direct links and reloads work. Serve existing assets normally.

## Where the backend takes over

The authentication in this lab is simulated. Demo passwords are public fixtures and browser storage is editable. The local data in the actions and dashboard resets on reload. Data-mode loaders and actions here execute in the browser. Client guards, hidden links, and lazy chunks control the experience and provide no security boundary.

In a MERN app, the login endpoint verifies the password against a stored hash and creates a server-managed session. The browser can send an HttpOnly session cookie with appropriate Secure and SameSite settings. For cookie-authenticated writes, apply the app's CSRF protections. For each protected API request, the server resolves the session, loads the current user and permissions, and validates the requested operation and resource. Verify ownership or tenant membership wherever access depends on the specific record.

Here is a server-side example for the dashboard's admin action. The names for session lookup, validation, and persistence stand for your app's existing server services.

```js
app.post('/api/projects', async (req, res) => {
  const user = await userFromVerifiedSession(req)
  if (!user) return res.sendStatus(401)
  if (user.role !== 'admin') return res.sendStatus(403)

  const title = typeof req.body?.title === 'string' ? req.body.title.trim() : ''
  if (!title || title.length > 60) {
    return res.status(400).json({ error: 'Enter a project name between 1 and 60 characters.' })
  }

  const project = await projects.create({ title, ownerId: user.id })
  return res.status(201).json(project)
})
```

The browser action would call that endpoint. It can redirect to login on `401`, show an access-denied state on `403`, or display the validation message on `400`. Apply the same principle to reads such as `GET /api/projects` and `GET /api/reports`. Test the API independently with an absent session, a member session, and an admin session. Expect `401`, `403`, and `201` respectively on a valid create request. Browser-supplied role fields must never determine API access.

References: [React Router route objects](https://reactrouter.com/start/data/route-object) and [React Router actions](https://reactrouter.com/start/data/actions).
