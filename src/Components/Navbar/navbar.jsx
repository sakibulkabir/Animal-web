import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import "./navbar.css";

const Navbar = () => {
  const [navbar, setNavbar] = useState(false);

  useEffect(() => {
    const changeBg = () => {
      setNavbar(window.scrollY >= 100);
    };

    window.addEventListener("scroll", changeBg);

    // cleanup (VERY IMPORTANT)
    return () => {
      window.removeEventListener("scroll", changeBg);
    };
  }, []);

  return (
    <nav
      className={`navbar navbar-expand fixed-top ${
        navbar ? "active" : ""
      }`}
    >
      {/* Logo */}
      <NavLink to="/" className="navbar-brand">
        <span>R</span>isat 
      </NavLink>

      {/* Menu */}
      <ul className="navbar-nav">
        <li className="nav-item">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            Home
          </NavLink>
        </li>

        <li className="nav-item">
          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            About
          </NavLink>
        </li>

        <li className="nav-item">
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            Contact
          </NavLink>
        </li>

        <li className="nav-item">
          <NavLink
            to="/gallery"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            Gallery
          </NavLink>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
