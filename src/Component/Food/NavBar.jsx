import React from "react";
import { NavLink } from "react-router-dom";
import Header from "./Header";


function NavBar() {
  return (
    <div>
      <Header />
      <div className="nav-links">
        <NavLink to="/veg" className="nav-item">Veg</NavLink>
        <NavLink to="/nonveg" className="nav-item">Non-Veg</NavLink>
        <NavLink to="/sweet" className="nav-item">Sweets</NavLink>
      </div>
    </div>
  );
}

export default NavBar;
