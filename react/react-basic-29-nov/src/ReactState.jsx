import React, { useState } from "react";

// state

// function Counter(){

//     // const [state, setState]  = useState(initialValue);

//     const [count, setCount]  = useState(0);

//   console.log('Counter rendered')

//   // let count = 0 ;

//   // is the state updated immediately?

//   function increment(){
//     // debugger
//     // count ++;

//     console.log('Before: ', count)

//     setCount(count + 1)
//     console.log('After: ', count)
//   }

//   console.log('Render: ', count)

//   return (
//     <>
//       <h1>{count}</h1>
//      <button onClick={increment} >Increment</button>
//     </>
//   )

// }

//if we set the same state
//in that case react can skip unnecessary rendering work when the enw state is identical
//to the current state

// internally it uses Object.is() for this comparison

// function Counter(){
//   // const [state, setState]  = useState(initialValue);
//   const [count, setCount]  = useState(0);

// console.log('Counter rendered')

// // let count = 0 ;
// // is the state updated immediately?
// console.log('Render: ', count)
// return (
//   <>
//     <h1>{count}</h1>
//    <button onClick={() => setCount(1)} >Set to 1</button>
//   </>
// )

// }

// closures

// function Counter(){

//     // const [state, setState]  = useState(initialValue);

//     const [count, setCount]  = useState(0);

//   console.log('Counter rendered')

//   // let count = 0 ;

//   // is the state updated immediately?

//   function increment(){
//     // debugger
//     // count ++;

//     console.log('Before: ', count)

//     setCount(count + 1)
//     console.log('After: ', count)
//   }

//   console.log('Render: ', count)

//   return (
//     <>
//       <h1>{count}</h1>
//      <button onClick={increment} >Increment</button>
//     </>
//   )

// }

// stale closures

// function Counter(){

//   // const [state, setState]  = useState(initialValue);

//   const [count, setCount]  = useState(0);

// console.log('Counter rendered')

// // let count = 0 ;

// // is the state updated immediately?

// function increment(){
//   // debugger
//   // count ++;

//   console.log('Before: ', count)

//   setCount(count + 1)
//   console.log('After: ', count)
// }

// function showCount(){
//   setTimeout(() => {
//     alert(count)
//   }, 3000)
// }

// console.log('Render: ', count)

// return (
//   <>
//     <h1>{count}</h1>
//    <button onClick={increment} >Increment</button>

//    <button onClick={showCount} >
//     Show Count after 3 secs
//    </button>
//   </>
// )

// }

// function Counter() {
//   // const [state, setState]  = useState(initialValue);

//   const [count, setCount] = useState(0);

//   console.log("Counter rendered");

//   // let count = 0 ;

//   // is the state updated immediately?

//   function increment() {
//     // debugger
//     // count ++;
//     console.log("Before: ", count);
//     // setCount(count + 1);
//     // setCount(count + 1);
//     // setCount(count + 1);

//     // react gives us the updater function

//     setCount((prevCount) =>  prevCount + 1)
//     setCount((prevCount) =>  prevCount + 1)
//     setCount((prevCount) =>  prevCount + 1)

//     console.log("After: ", count);
//   }
//   console.log("Render: ", count);

//   return (
//     <>
//       <h1>{count}</h1>
//       <button onClick={increment}>Increment 3 times</button>
//     </>
//   );
// }


// solution stale closures

function Counter(){

  // const [state, setState]  = useState(initialValue);

  const [count, setCount]  = useState(0);

console.log('Counter rendered')

// let count = 0 ;

// is the state updated immediately?

function increment(){
  // debugger
  // count ++;

  console.log('Before: ', count)

  setCount(count + 1)
  console.log('After: ', count)
}

function delayCount(){
  setTimeout(() => {
    setCount(count + 1)
  }, 3000)
}

console.log('Render: ', count)

return (
  <>
    <h1>{count}</h1>
   <button onClick={increment} >Increment</button>

   <button onClick={delayCount} >
    Show Count after 3 secs
   </button>
  </>
)

}
function App() {
  console.log("App rendered");

  return (
    <div>
      <Counter />
    </div>
  );
}

export default App;
