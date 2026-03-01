import React from "react";
import { FaFacebook, FaLinkedin, FaTwitter } from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = ({ theme = "dark" }) => {
  const footerStyle = theme === "dark" ? styles.footerDark : styles.footerLight;
  const linkStyle = theme === "dark" ? styles.linkDark : styles.linkLight;

  return (
    <footer style={footerStyle}>
      <div>
        <Link to="/Resources" style={linkStyle}>
          Resources
        </Link>
        <Link to="/Legal" style={linkStyle}>
          Legal
        </Link>
      </div>
      <div style={styles.socialIcons}>
        <a
          href="https://facebook.com"
          target="_blank"
          rel="noopener noreferrer"
          style={linkStyle}
        >
          <FaFacebook size={20} />
        </a>
        <a
          href="https://linkedin.com"
          target="_blank"
          rel="noopener noreferrer"
          style={linkStyle}
        >
          <FaLinkedin size={20} />
        </a>
        <a
          href="https://twitter.com"
          target="_blank"
          rel="noopener noreferrer"
          style={linkStyle}
        >
          <FaTwitter size={20} />
        </a>
      </div>
    </footer>
  );
};

const styles = {
  footerDark: {
    background: "var(--bg-secondary)",
    padding: "32px 60px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    borderTop: "1px solid var(--border-color)",
  },
  linkDark: { 
    color: "var(--text-secondary)", 
    textDecoration: "none", 
    margin: "0 16px",
    fontWeight: "500",
    transition: "color var(--transition-fast)" 
  },
  footerLight: { // Leaving light mode intact but shifting variables as needed if light mode is used
    backgroundColor: "#f9f9f9",
    padding: "32px 60px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    borderTop: "1px solid #e0e0e0",
    color: "#555",
  },
  linkLight: { color: "#555", textDecoration: "none", margin: "0 16px", fontWeight: "500" },
  socialIcons: { display: "flex", gap: "20px" },
};

export default Footer;
