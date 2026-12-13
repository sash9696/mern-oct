import { Link, Route, Routes, useLocation, useNavigate } from 'react-router'
import { DemoSession, Missing, RequireSignIn, demoWarning, useDemoSession } from '../shared.jsx'

function Login() {
  const { signIn } = useDemoSession()
  const { state } = useLocation()
  const navigate = useNavigate()

  function enter() {
    signIn()
    // The return target comes from this router's own location state.
    const { pathname, search, hash } = state?.from ?? { pathname: '/private', search: '', hash: '' }

    // /private?tab=notes#example
    // {
    //   pathname:/private,
    //   search:'?tab=notes',
    //   hash:'#example'
    // }


    navigate({ pathname, search, hash }, { replace: true })
  }

  return <><h2>Sign in</h2><button onClick={enter}>Enter as demo user</button></>
}

function PrivatePage() {
  const { signOut } = useDemoSession()
  return <><h2>Private page</h2><button onClick={signOut}>Sign out</button></>
}

export default function Lesson() {
  return (
    <DemoSession>
      <h1>Protected routes</h1>
      <p>{demoWarning}</p>
      <nav><Link to="/">Public page</Link><Link to="/private?tab=notes#example">Private page</Link></nav>
      <Routes>
        <Route index element={<p>Try opening the private page as a guest.</p>} />
        <Route path="login" element={<Login />} />
        <Route element={<RequireSignIn />}>
          <Route path="private" element={<PrivatePage />} />
        </Route>
        {/* <Route element={<RequireSignIn />}>
          <Route path="/abc" element={<ABCPage />} />
        </Route> */}
        <Route path="*" element={<Missing />} />
      </Routes>
    </DemoSession>
  )
}
