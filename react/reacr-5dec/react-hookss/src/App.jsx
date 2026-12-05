import React, { useRef } from 'react'

function App() {

  const countRef  = useRef(0);


  console.log(countRef)

  //react returns the same ref object across subsequent renders of the same mounted component

  

  return (
    <div>App</div>
  )
}

export default App