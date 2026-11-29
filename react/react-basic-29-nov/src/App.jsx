import React, { useState } from "react";

// batching

// function App() {

//   const [count, setCount] = useState(0);
//   const [name, setName] = useState('John');
//   const [active, setActive] = useState(false);

//   console.log("Render", count, name, active)

//   function handleClick(){
//     setCount(10);
//     setName('Peter')
//     setActive(true);
//   }

//   return (
//     <div>
//       <h1>{count}</h1>
//       <p>{name}</p>
//       <p>{active ? 'Active' : "Inactive"}</p>

//       <button onClick={handleClick} >Update All</button>
//     </div>
//   )
// }

// export default App

// with create  root

// Batching
//React onClick
// setTimeout callback
//Promise callback
//Native event handlers

// what if we force the react to update the DOM immediatly

// flushSync api from react-dom

// function App() {
//   const [user, setUser] = useState({
//     name: "John",
//     age: 20,
//   });

//   function updateAge() {
//     // reference does not changed
//     // incorrect approach
//     // user.age ++;
//     // setUser(user)

//     // correct approach is to create  a new object

//     // immutable updates
//     // setUser({
//     //   ...user,
//     //   age: user.age + 1,
//     // });

//     setUser(prevUser => ({
//       ...prevUser,
//       age:prevUser.age + 1
//     }));

//     console.log(user);
//   }

//   console.log("Rendered", user.age);

//   return (
//     <div>
//       <h1>{user.name}</h1>
//       <p>{user.age}</p>

//       <button onClick={updateAge}>Increase Age</button>
//     </div>
//   );
// }

// export default App;





function App() {
  const [user, setUser] = useState({
    name: "John",
    age: 20,
  });

  const [count, setCount] = useState(0)

  function updateAge() {
    // reference does not changed
    // incorrect approach
    user.age ++;
    setUser(user)


    console.log(user);
  }

  console.log("Rendered", user.age);

  return (
    <div>
      <h1>{user.name}</h1>
      <p>{user.age}</p>

      <button onClick={updateAge}>Increase Age</button>
      <button onClick={() => setCount(count + 1)}>Increase Count</button>

    </div>
  );
}

export default App;