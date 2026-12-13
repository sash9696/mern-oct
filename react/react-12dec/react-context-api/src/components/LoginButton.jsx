import React from 'react'
import { useUserValue } from '../context/AuthContext'

function LoginButton() {

    const {user, login, logout} = useUserValue();

  return (
    <button onClick={user ? logout : login} >
        {user ? 'Logout' : 'Login'}
    </button>
  )
}

export default LoginButton