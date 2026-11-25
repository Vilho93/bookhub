import { useState } from "react";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import "./Navbar.css";

function Navbar() {

  const navigate =
    useNavigate();

  const [menuOpen, setMenuOpen] =
    useState(false);

  const logout = () => {

    localStorage.removeItem(
      "bookhubToken"
    );

    localStorage.removeItem(
      "bookhubUser"
    );

    navigate("/login");
  };

  return (
    <nav className="navbar">

      <div className="navbar-logo">
        BOOKHUB
      </div>

      <button
        className="menu-button"
        onClick={() =>
          setMenuOpen(!menuOpen)
        }
      >
        ☰
      </button>

      <div
        className={`navbar-links ${
          menuOpen
            ? "active"
            : ""
        }`}
      >

        <Link to="/">
          Home
        </Link>

        <Link to="/books">
          Haku
        </Link>

        <Link to="/add-book">
          Lisää kirja
        </Link>

        <Link to="/profile">
          Profiili
        </Link>

        <button
          className="logout-button"
          onClick={logout}
        >
          Log out
        </button>

      </div>

    </nav>
  );
}

export default Navbar;