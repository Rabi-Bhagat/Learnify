import React from "react";
import { NavLink, useNavigate } from "react-router-dom"; // Add useNavigate
import {
  FaTachometerAlt,
  FaBook,
  FaChalkboardTeacher,
  FaEnvelope,
  FaStar,
  FaSignOutAlt,
} from "react-icons/fa";

// Data for navigation links, including the URL path for each
const navLinks = [
  { to: "/dashboard", icon: <FaTachometerAlt />, text: "Dashboard" },
  { to: "/courses", icon: <FaBook />, text: "Courses" },
  { to: "/live-class", icon: <FaChalkboardTeacher />, text: "Live Class room" },
  { to: "/messages", icon: <FaEnvelope />, text: "Messages" },
  { to: "/reviews", icon: <FaStar />, text: "Reviews" },
];

const Sidebar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Clear any stored user data/tokens
    localStorage.removeItem("userToken"); // If you're using token authentication
    localStorage.clear(); // Or clear all stored data

    // Show logout notification (optional)
    alert("Successfully logged out");

    // Redirect to login page
    navigate("/login");
  };

  return (
    <aside style={styles.sidebar}>
      <div style={styles.sidebarTop}>
        <h2 style={styles.logo}>Learnify</h2>
        <nav>
          {navLinks.map((link) => (
            <NavLink
              to={link.to}
              key={link.text}
              style={({ isActive }) =>
                isActive ? styles.activeNavItem : styles.navItem
              }
            >
              {link.icon}
              <span style={styles.navText}>{link.text}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      <button onClick={handleLogout} style={styles.logoutButton}>
        <FaSignOutAlt />
        <span style={styles.navText}>Log Out</span>
      </button>
    </aside>
  );
};

// The missing styles object
const styles = {
  sidebar: {
    width: "280px",
    background: "linear-gradient(180deg, var(--bg-tertiary) 0%, var(--bg-primary) 100%)",
    padding: "32px 20px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    borderRight: "1px solid var(--border-color)",
    boxShadow: "4px 0 24px rgba(0, 0, 0, 0.2)",
  },
  sidebarTop: {},
  logo: {
    textAlign: "center",
    marginBottom: "48px",
    fontSize: "2.2rem",
    fontWeight: "700",
    letterSpacing: "-1px",
    background: "-webkit-linear-gradient(45deg, var(--accent-primary), var(--accent-secondary))",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },
  navItem: {
    display: "flex",
    alignItems: "center",
    padding: "16px 20px",
    textDecoration: "none",
    borderRadius: "var(--radius-md)",
    color: "var(--text-secondary)",
    marginBottom: "8px",
    transition: "all var(--transition-fast)",
    fontWeight: "500",
  },
  activeNavItem: {
    display: "flex",
    alignItems: "center",
    padding: "16px 20px",
    textDecoration: "none",
    borderRadius: "var(--radius-md)",
    color: "var(--accent-primary)",
    background: "rgba(56, 189, 248, 0.1)",
    border: "1px solid rgba(56, 189, 248, 0.2)",
    marginBottom: "8px",
    fontWeight: "600",
    boxShadow: "0 4px 12px rgba(56, 189, 248, 0.05)",
  },
  navText: {
    marginLeft: "16px",
  },
  logoutButton: {
    background: "rgba(239, 68, 68, 0.05)",
    border: "1px solid rgba(239, 68, 68, 0.2)",
    color: "var(--error-color)",
    padding: "14px",
    width: "100%",
    borderRadius: "var(--radius-md)",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "600",
    transition: "all var(--transition-fast)",
  },
};

export default Sidebar;
