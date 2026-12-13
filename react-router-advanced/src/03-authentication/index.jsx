import { useState } from 'react'
import { Link, Route, Routes, useLocation, useNavigate } from 'react-router'
import { DemoSession, Missing, RequireSignIn, demoWarning, useDemoSession } from '../shared.jsx'

function Login() {
  const { signIn } = useDemoSession()
  const { state } = useLocation()
  const navigate = useNavigate()
  const [error, setError] = useState('')

  function submit(event) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    console.log('fields', fields.get('username'))
    // These public fixtures model the flow. Never put real credentials in client code.
    if (fields.get('username') !== 'student' || fields.get('password') !== 'router-demo') {
      console.info('[login] rejected demo credentials')
      setError('Demo credentials did not match.')
      return
    }
    signIn()
    const { pathname, search, hash } = state?.from ?? { pathname: '/profile', search: '', hash: '' }
    navigate({ pathname, search, hash }, { replace: true })
  }

  return (
    <>
      <h2>Sign in</h2>
      <p>Use <code>student</code> and <code>router-demo</code>.</p>
      <form onSubmit={submit}>
        <label>Username <input name="username" autoComplete="off" required /></label>
        <label>Demo password <input name="password" type="password" autoComplete="off" required /></label>
        <button>Sign in</button>
      </form>
      {error && <p role="alert">{error}</p>}
    </>
  )
}

function Profile() {
  const { signOut } = useDemoSession()
  return <><h2>Profile</h2><p>Signed in as student.</p><button onClick={signOut}>Sign out</button></>
}

export default function Lesson() {
  return (
    <DemoSession storageKey="router-lab-auth">
      <h1>Authentication</h1>
      <p>{demoWarning}</p>
      <nav><Link to="/">Lesson start</Link><Link to="/profile">Profile</Link></nav>
      <Routes>
        <Route index element={<p>Open the profile to try the demo login.</p>} />
        <Route path="login" element={<Login />} />
        <Route element={<RequireSignIn />}><Route path="profile" element={<Profile />} /></Route>
        <Route path="*" element={<Missing />} />
      </Routes>
    </DemoSession>
  )
}
