import React from "react";
import { NavLink } from "react-router-dom";

function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        <NavLink to="/" className="logo">My<span>Expenses</span></NavLink>
        <nav className="navigation">
          <NavLink to="/">მთავარი</NavLink>
          <NavLink to="/expenses">ხარჯები</NavLink>
          <NavLink to="/statistics">სტატისტიკა</NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Header;