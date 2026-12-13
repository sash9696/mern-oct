import { Link, Route, Routes, useLocation, useNavigate } from 'react-router'
import { DemoSession, Missing, RequireAdmin, RequireSignIn, demoWarning, useDemoSession } from '../shared.jsx'

function Login() {
  const { signIn } = useDemoSession()
  const { state } = useLocation()
  const navigate = useNavigate()

  function choose(role) {
    signIn(role)
    const { pathname, search, hash } = state?.from ?? { pathname: '/account', search: '', hash: '' }
    navigate({ pathname, search, hash }, { replace: true })
  }

  return <><h2>Choose a demo role</h2><div className="controls">
    <button onClick={() => choose('member')}>Sign in as member</button>
    <button onClick={() => choose('admin')}>Sign in as admin</button>
  </div></>
}

function Pages() {
  const { user, signOut } = useDemoSession()

  return (
    <>
      <h1>Role-based authorization</h1>
      <p>{demoWarning}</p>
      <p>Current role: {user?.role ?? 'guest'} {user && <button onClick={signOut}>Sign out</button>}</p>
      <nav><Link to="/login">Choose role</Link><Link to="/account">Account</Link><Link to="/admin">Admin</Link></nav>
      <Routes>
        <Route index element={<p>Try Admin as a guest, member and admin.</p>} />
        <Route path="login" element={<Login />} />
        <Route path="forbidden" element={<h2>403 — Admin role required</h2>} />
        <Route element={<RequireSignIn />}>
          <Route path="account" element={<h2>Account</h2>} />
          <Route element={<RequireAdmin />}>
            <Route path="admin" element={<h2>Admin area</h2>} />
          </Route>
        </Route>
        <Route path="*" element={<Missing />} />
      </Routes>
    </>
  )
}

export default function Lesson() {
  return <DemoSession><Pages /></DemoSession>
}
