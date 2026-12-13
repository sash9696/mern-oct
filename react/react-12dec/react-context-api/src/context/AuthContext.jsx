import React, { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  function login() {
    setUser({
      id: 101,
      name: "John",
      role: "Admin",
    });
  }

  function logout() {
    setUser(null);
  }
  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useUserValue = () => useContext(AuthContext);



