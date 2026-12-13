import React from "react";
import { useUserValue } from "../context/AuthContext";

function Navbar() {
  const { user } = useUserValue();
  return <h2>{user ? `Welcome. ${user.name}` : "Guest"}</h2>;
}

export default Navbar;
