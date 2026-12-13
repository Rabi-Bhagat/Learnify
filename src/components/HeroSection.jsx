import React from "react";
import { Link } from "react-router-dom";
import heroImage from "../assets/a.jpg";

const HeroSection = () => (
  <div style={styles.heroContainer}>
    <div style={{ maxWidth: "50%" }}>
      <h1 style={{ color: "var(--text-primary)", fontSize: "4rem", marginBottom: "20px", lineHeight: 1.1 }}>
        Learnify Website
      </h1>
      <h2
        style={{
          color: "var(--accent-primary)",
          fontSize: "2.5rem",
          letterSpacing: "2px",
          marginBottom: "40px",
        }}
      >
        LANGUAGE
      </h2>
      <Link to="/dashboard">
        <button style={styles.heroButton}>Start Today</button>
      </Link>
    </div>
    <div style={{ flexShrink: 0 }}>
      <img src={heroImage} alt="Learnify" style={styles.heroImage} />
    </div>
  </div>
);

const styles = {
  heroContainer: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "110px 80px 60px",
    background: "linear-gradient(135deg, var(--bg-primary) 0%, var(--bg-tertiary) 100%)",
    minHeight: "85vh",
    gap: "40px",
    flexWrap: "wrap",
  },
  heroButton: {
    padding: "15px 60px",
    background: "linear-gradient(to right, var(--accent-primary), var(--accent-secondary))",
    color: "white",
    borderRadius: "var(--radius-md)",
    border: "none",
    cursor: "pointer",
    textTransform: "uppercase",
    fontSize: "1rem",
    fontWeight: "bold",
    boxShadow: "0 4px 20px 0 rgba(56, 189, 248, 0.4)",
  },
  heroImage: {
    width: "480px",
    maxWidth: "100%",
    height: "auto",
    borderRadius: "var(--radius-lg)",
    boxShadow: "0 20px 40px rgba(0, 0, 0, 0.4)",
    border: "1px solid var(--border-color)",
  },
};

export default HeroSection;
