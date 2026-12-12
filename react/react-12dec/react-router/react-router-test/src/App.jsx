// import { Routes, Route, useNavigate,Link } from "react-router";

// function Home(){

//   const navigate = useNavigate();
//   return (
//     <div>
//       <h1>Home Page</h1>

//       <button onClick={() => navigate('/products')} >Go to Products</button>
//     </div>
//   )

// }

// function About(){
//   return <h1>About Page</h1>
// }

// function App() {
//   return (
//     <div>
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="about" element={<About />} />
//       </Routes>

//       <Link to='/' >Home</Link>
//       &nbsp;
//       <Link to='/about'>About</Link>

//     </div>
//   );
// }

// export default App;

import React from "react";
import { Routes, Route, useNavigate, Link ,Outlet} from "react-router";

function Home() {
  return <h1>Home Page</h1>;
}

function Dashboard() {
  return (
    <div>
      <h1>Dashboard</h1>
      {/* will either be <Home/> or <Settings/> */}
      <Outlet />
    </div>
  );
}

function Settings() {
  return <h1>Settings</h1>;
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="dashboard" element={<Dashboard />}>
        <Route index element={<Home />} />
        <Route path="settings" element={<Settings />} />
      </Route>
    </Routes>
  );
}

export default App;
