import React from 'react'
import { useUserValue } from '../context/AuthContext'

function Profile() {

    const {user} = useUserValue();

    if(!user){
        return <p>Please log in</p>
    }

  return (
    <div>
        <h2>Profile</h2>
        <p>Name: {user.name}</p>
        <p>Role: {user.role}</p>

    </div>
  )
}

export default Profile