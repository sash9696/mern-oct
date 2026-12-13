import React, { createContext, useContext, useState } from "react";

const ThemeContext = createContext(null);

function Header() {
    const {theme} =  useContext(ThemeContext);

  return <h2>Header theme: {theme} </h2>;
}

function Content() {
  const {theme} =  useContext(ThemeContext);

  return <h2>Content theme: {theme} </h2>;
}

function ThemeButton() {

  const {toggleTheme} =  useContext(ThemeContext);

  return <button onClick={toggleTheme} >Toggle Theme</button>;
}
function App() {
  const [theme, setTheme] = useState("light");

  function toggleTheme() {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  }

  console.log('App rendered')

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <Header />
      <Content />
      <ThemeButton />
    </ThemeContext.Provider>
  );
}

export default App;
