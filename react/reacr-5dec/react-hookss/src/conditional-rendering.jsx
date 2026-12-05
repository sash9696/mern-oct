import React, { useState } from "react";

// function App() {
//   const isLoggedIn = true;

//   if (isLoggedIn) {
//     return <h1>Welcome Back</h1>;
//   } else {
//     return <h1>Please Log in</h1>;
//   }
// }

// export default App;

// function App() {
//   const [isLoggedIn, setIsLoggedIn] = useState(false);
//   return (
//     <>
//       <h1>{isLoggedIn ? "Welcome back" : "Please log in"}</h1>

//       <button onClick={() => setIsLoggedIn(!isLoggedIn)}>
//         {isLoggedIn ? "Logout" : "Login"}{" "}
//       </button>
//     </>
//   );
// }

// export default App;

// function App() {
//   const isAdmin = true
//   return (
//     <>
//       <h1>Dashboard</h1>

//       {isAdmin && <button>Delete User</button>}
//     </>
//   );
// }

// export default App;

// function App() {
//   const [items, setItems] = useState([]);

//   return (
//     <>
//       <h1>Shopping Cart</h1>
// {/*
//       {items.length > 0 && (
//         <p>You have items in your cart</p>
//       )} */}

// {!!items.length && (
//         <p>You have items in your cart</p>
//       )}

//       {/* {0 && (
//         <p>You have items in your cart</p>
//       )}  */}

//       <button onClick={() => setItems(["Laptop"])} >Add item</button>
//     </>
//   );
// }

// export default App;

// function Counter(){
//   const [count, setCount] = useState(0);

//   console.log("Counter rendered: ", count)

//   return (
//     <>
//     <h2>{count}</h2>

//     <button onClick={() => setCount(count + 1)} >Increment</button>

//     </>
//   )
// }

// function App() {
//   const [show, setShow] = useState(true);

//   return (
//     <div>
//       <button onClick={() => setShow(!show)} >
//         Toggle
//       </button>

//       {show && <Counter/>}
//     </div>
//   )
// }

// export default App

// function App() {
//   const [show, setShow] = useState(true);

//   return (
//     <div>
//       <button onClick={() => setShow(!show)} >
//         Toggle
//       </button>

//       <div style={{display: show ? 'block' : 'none'}} >
//         <Counter/>
//       </div>
//     </div>
//   )
// }

// export default App

function Counter({ name }) {
  const [count, setCount] = useState(0);

  console.log("Counter rendered: ", count);

  return (
    <>
      <h2>
        {name}: {count}
      </h2>

      <button onClick={() => setCount(count + 1)}>Increment</button>
    </>
  );
}

// function App() {
//   const [show, setShow] = useState(true);

//   return (
//     <div>
//       <button onClick={() => setShow(!show)}>Switch User</button>

//       {show ? <Counter name="John" /> : <Counter name="Peter" />}
//     </div>
//   );
// }

// Peter recieves the same count as John
// React sees the same component type i.e. Counter at the same position in the tree
// therefore react preservers its state and updates its props

// u can solve by usinbg a key



function App() {
  const [show, setShow] = useState(true);

  return (
    <div>
      <button onClick={() => setShow(!show)}>Switch User</button>

      {show ? <Counter key="John"  name="John" /> : <Counter key="Peter" name="Peter" />}
    </div>
  );
}


export default App;
