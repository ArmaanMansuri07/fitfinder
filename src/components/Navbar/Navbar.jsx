import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="navbar">

      <div className="logo">
        <Link to="/">
          <span>Fit</span>Finder
        </Link>
      </div>

      <nav className={menuOpen ? "nav-menu active" : "nav-menu"}>

        <NavLink to="/" onClick={closeMenu}>
          Home
        </NavLink>

        <NavLink to="/about" onClick={closeMenu}>
          About
        </NavLink>

        <NavLink to="/location" onClick={closeMenu}>
          Locations
        </NavLink>

        <NavLink to="/contact" onClick={closeMenu}>
          Contact
        </NavLink>

        <Link
          to="/contact"
          className="mobile-join-btn"
          onClick={closeMenu}
        >
          Join Now
        </Link>

      </nav>

      <Link to="/contact" className="desktop-join-btn">
        Join Now
      </Link>

      <div
        className={menuOpen ? "hamburger active" : "hamburger"}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span></span>
        <span></span>
        <span></span>
      </div>

    </header>
  );
}

export default Navbar;