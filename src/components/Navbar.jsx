import React from "react";
import { Link } from "react-router-dom";
import About from "./About";
function Navbar() {
  const navbarStyle = {
    position: "fixed",
    top: "0",
    left: "0",
    width: "100%",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "16px 40px",
    background: "rgba(11, 17, 32, 0.8)",
    backdropFilter: "blur(12px)",
    WebkitBackdropFilter: "blur(12px)",
    zIndex: 1000,
    borderBottom: "1px solid var(--border-color)",
    boxShadow: "0 4px 30px rgba(0, 0, 0, 0.5)",
    transition: "all var(--transition-normal)",
  };

  const linkStyle = {
    color: "var(--text-primary)",
    textDecoration: "none",
    margin: "0 16px",
    fontSize: "1rem",
    fontWeight: "500",
    transition: "color var(--transition-fast)",
  };

  const buttonLinkStyle = {
    margin: "0 8px",
    padding: "10px 24px",
    color: "white",
    background: "linear-gradient(to right, var(--accent-primary), var(--accent-secondary))",
    borderRadius: "var(--radius-md)",
    textDecoration: "none",
    display: "inline-block",
    fontWeight: "600",
    boxShadow: "0 4px 14px 0 rgba(56, 189, 248, 0.39)",
    transition: "transform 0.2s ease, box-shadow 0.2s ease",
  };

  const loginButtonStyle = {
    ...buttonLinkStyle,
    background: "transparent",
    border: "1px solid var(--accent-primary)",
    color: "var(--accent-primary)",
    boxShadow: "none",
  };

  return (
    <nav style={navbarStyle}>
      <div>
        <Link to="/" style={linkStyle}>
          Home
        </Link>
        <Link to="/Contact" style={linkStyle}>
          Contact
        </Link>
        <Link to="/about" style={linkStyle}>
          About
        </Link>
      </div>

      <div>
        <Link to="/login" style={loginButtonStyle}>
          Login
        </Link>
        <Link to="/signup" style={buttonLinkStyle}>
          Sign up
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
