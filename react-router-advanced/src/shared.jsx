import { createContext, useContext, useState } from 'react'
import {
  Link, Navigate, Outlet, isRouteErrorResponse, useLocation, useRouteError,
} from 'react-router'

const DemoContext = createContext(null)

export const demoWarning =
  'Classroom simulation. Browser state is editable and provides no security.'

export function DemoSession({ storageKey, children }) {
  const [user, setUser] = useState(() => {
    const role = storageKey && sessionStorage.getItem(storageKey)
    return role === 'member' || role === 'admin' ? { role } : null
  })

  function signIn(role = 'member') {
    if (storageKey) sessionStorage.setItem(storageKey, role)
    setUser({ role })
    console.log(sessionStorage.getItem(storageKey))
    console.info('[session] signed in as', role)
  }

  function signOut() {
    if (storageKey) sessionStorage.removeItem(storageKey)
    setUser(null)
    console.info('[session] signed out')
  }

  return <DemoContext.Provider value={{ user, signIn, signOut }}>{children}</DemoContext.Provider>
}

export function useDemoSession() {
  return useContext(DemoContext)
}

export function RequireSignIn() {
  const { user } = useDemoSession()
  const location = useLocation()

  // Save the matched URL so login can resume the intended navigation.
  if (!user) {
    console.info('[guard] redirecting guest from', location.pathname)
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  return <Outlet />
}

export function RequireAdmin() {
  const { user } = useDemoSession()
  return user?.role === 'admin' ? <Outlet /> : <Navigate to="/forbidden" replace />
}

export function Missing() {
  return <><h2>Page not found</h2><Link to="/">Lesson start</Link></>
}

export function RouteProblem() {
  const error = useRouteError()
  const message = isRouteErrorResponse(error)
    ? `${error.status} — ${error.data || error.statusText}`
    : 'Unexpected route error. See the console for details.'
  if (!isRouteErrorResponse(error)) console.error(error)
  return <><h2>Route error</h2><p role="alert">{message}</p><Link to="/">Lesson start</Link></>
}

export function wait(ms, signal) {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(signal.reason)
      return
    }

    function abort() {
      clearTimeout(timer)
      reject(signal.reason)
    }

    const timer = setTimeout(() => {
      signal?.removeEventListener('abort', abort)
      resolve()
    }, ms)
    signal?.addEventListener('abort', abort, { once: true })
  })
}
