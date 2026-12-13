import React, { createContext, useContext } from "react";

const UserContext = createContext(null);

function UserProfile() {
  const user = useContext(UserContext);

  console.log(user);

  return (
    <>
      <h2>Welcome,{user.name} </h2>
      <p>Role: {user.role} </p>
    </>
  );
}

function Navbar() {
  return <UserProfile />;
}

function Header() {
  return <Navbar />;
}

function App() {
  const user = {
    name: "John",
    role: "Admin",
  };

  return (
    // <UserContext.Provider value={user}>

    //   <Header/>

    // </UserContext.Provider>

    <UserContext value={user}>
      <Header />
    </UserContext>
  );
}

export default App;
