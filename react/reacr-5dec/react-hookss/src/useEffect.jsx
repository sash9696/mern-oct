import React, { useEffect, useState } from "react";

// react hooks

//before 16.8 version of react all of this was done by class components
//

// rules of hooks
// they should called  at thr top level of a function component or a custom hook

// side effects

// side effects during rendering, its not recommeded

// let externalCount = 0;

// function App() {

//   const [count, setCount] = useState(0)

//   externalCount ++;

//   console.log('External count: ', externalCount)

//   return (
//     <div>
//       <h1>State: {count}</h1>

//       <h2>External: {externalCount}</h2>

//       <button onClick={() => setCount(count + 1)} >Increment</button>
//     </div>
//   )
// }

// export default App

// where should side effects happen.

// 1.Event handlers
// user performed an action

// function App() {
//   function handleClick() {
//     localStorage.setItem("username", "John");

//     alert("User Saved");
//   }

//   return (
//     <div>
//       <button onClick={handleClick}>Save user</button>
//     </div>
//   );
// }

// export default App;

// 2.useEffect hook
// UI needs external symchornization

// function App() {
//   const [count, setCount] = useState(0);

//   debugger
//   // useEffect(callback, [dependencies])

//   useEffect(() => {
//     debugger
//     console.log('useEffect ran')

//     document.title = `Count: ${count}`;

//   }, [count])

//   console.log('Counter rendered')

//   return (
//     <div>
//       <h1>{count}</h1>
//       <button onClick={() => setCount(count + 1)}>Increment</button>
//     </div>
//   );
// }

// export default App;

//bad approach

// function App() {
//   const [firstName, setFirstName] = useState("John");
//   const [lastName, setLastName] = useState("Doe");
//   const [fullName, setFullName] = useState("");

//   // useEffect(callback, [dependencies])

//   useEffect(() => {
//     console.log('useEffect ran')

//     setFullName(firstName + " " + lastName )

//   }, [firstName, lastName])

//   console.log('Counter rendered')

//   return (
//     <div>
//       <h1>{fullName}</h1>
//     </div>
//   );
// }

// export default App;

//good approach

// function App() {
//   const [firstName, setFirstName] = useState("John");
//   const [lastName, setLastName] = useState("Doe");

//   // useEffect(callback, [dependencies])

//   const fullName = firstName + " " + lastName;

//   console.log("Counter rendered");

//   return (
//     <div>
//       <h1>{fullName}</h1>
//     </div>
//   );
// }

// export default App;

// run on every render
// useEffect(() => {})

// // run once after component mounts
// useEffect(() => {},[])

// // run once after component mounts
// // and also run when any dependency changes
// useEffect(() => {},[count])

// cleanup

// useEffect(() => {

//   return () => {
//     // just before the component is about to unmount
//   }

// },[])



function Timer() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      console.log(`Timer running, ${intervalId}`);

      setSeconds((prev) => prev + 1);
    }, 1000);

    // Cleanup function
    return () => {
      clearInterval(intervalId);
      console.log("Timer stopped");
    };
  }, []);

  return <h1>{seconds}</h1>;
}

function App() {
  const [show, setShow] = useState(true);

  return (
    <div>
      <button onClick={() => setShow((prev) => !prev)}>
        Toggle Timer
      </button>

      {show && <Timer />}
    </div>
  );
}

export default App;
