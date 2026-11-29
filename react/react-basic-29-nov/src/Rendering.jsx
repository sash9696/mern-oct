import React from 'react'

// Rendering
// it means react callign your components to determine what should appear on the screen


// function App() {
//   console.log('App func executed')
//   return (
//     <div>App</div>
//   )
// }

// const element = <App/>

// //  <App/> creates a react element
// //internally react calls App()

// console.log(element)
// console.log('Element created')

// console.log(element.type === App)

// export default App

function Header(){
  // debugger
  console.log('Header rendered')
  return (
    <h1>Header</h1>
  )
  
}

function Footer(){
  console.log('Footer rendered')
  return (
    <h2>Footer</h2>
  )
  
}
// react is responsibl for calling your components
function App() {
  console.log('App rendered')
  return (
    <div>
      <Header/>
      <Footer/>
    </div>
  )
}

// const element = <App/>

// //  <App/> creates a react element
// //internally react calls App()

// console.log(element)
// console.log('Element created')

// console.log(element.type === App)

export default App

// In react 

// Render phase
// executes component functions 
//calculates the desired UI
//Must remain pure
//Can be restarted or discarded



// Commit phase
//Applies necesary changes to the DOM
//Updates the actual UI
//Performs DOM mutations
//Applies the completed rendering work
