import React from "react";
import { Link } from "react-router-dom";
import hirdentImage from "../assets/hirdent.jpg";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";

const Header = () => {
  const userName = localStorage.getItem("userName") || localStorage.getItem("userEmail") || "Learnify";
  const initial = userName.trim().charAt(0).toUpperCase() || "L";

  return (
    <header style={styles.header}>
      <div style={styles.headerLeft}>
        <input
          type="text"
          placeholder="Search your language partner..."
          style={styles.searchInput}
        />
        <Link to="/personalDetails" style={{ ...styles.settingsButton, textDecoration: "none" }}>
          Settings
        </Link>
        <div style={styles.avatar}>{initial}</div>
      </div>

      <Link to="/dashboard" style={styles.backButton}>
        Back
      </Link>
    </header>
  );
};

const PersonalDetailsContent = () => {
  const displayName = localStorage.getItem("userName") || "Hirdent Rajbanshi";
  const displayEmail = localStorage.getItem("userEmail");

  return (
    <main style={styles.mainContent}>
      <div style={styles.topRow}>
        {/* User Profile Card */}
        <div style={{ ...styles.card, ...styles.profileCard }}>
          <img
            src={hirdentImage}
            alt="User Profile"
            style={styles.profileImage}
          />
          <div style={styles.profileDetailsBox}>
            <p>
              <strong>Name:</strong> {displayName}
            </p>
            {displayEmail && (
              <p>
                <strong>Email:</strong> {displayEmail}
              </p>
            )}
            <p>
              <strong>Fluent in:</strong> Nepali, English, Chinese
            </p>
            <p>
              <strong>Learning:</strong> Spanish
            </p>
            <p>
              <strong>5 sessions complete</strong>
            </p>
          </div>
        </div>

      {/* Learning Language Card */}
      <div style={{ ...styles.card, ...styles.learningCard }}>
        <h3>Learning Language:</h3>
        <p style={styles.languageText}>Bhojpuri</p>
        <p style={styles.languageText}>Chineese</p>
      </div>
    </div>

    {/* Subscription Details Card */}
    <div style={{ ...styles.card, ...styles.subscriptionCard }}>
      <h3>Subscription Details</h3>
      <div style={styles.subscriptionHeader}>
        <h4>Pro Learner</h4>
        <span style={styles.activeBadge}>Active</span>
      </div>
      <div style={styles.subscriptionInfo}>
        <div>
          <p>
            <strong>Price:</strong> $19.99/month
          </p>
          <p>
            <strong>Next Billing Date:</strong> October 26, 2025
          </p>
        </div>
        <div>
          <p>
            <strong>Billing Cycle:</strong> Monthly
          </p>
        </div>
      </div>
      <div style={styles.planFeatures}>
        <h4>Plan Features:</h4>
        <ul>
          <li>Unlimited 1-on-1 sessions</li>
          <li>Access to premium learning materials</li>
          <li>Priority tutor matching</li>
          <li>Personalized feedback system</li>
          <li>24/7 technical support</li>
        </ul>
      </div>
    </div>
  </main>
  );
};

// The complete page component
const PersonalDetails = () => {
  return (
    <div style={styles.pageContainer}>
      <Sidebar />
      <div style={styles.mainWrapper}>
        <Header />
        <PersonalDetailsContent />
        <Footer />
      </div>
    </div>
  );
};

// Centralized styles object
const styles = {
  pageContainer: {
    display: "flex",
    background: "var(--bg-primary)",
    color: "var(--text-primary)",
    minHeight: "100vh",
    fontFamily: "Inter, sans-serif",
  },
  sidebar: {
    width: "250px",
    backgroundColor: "#27293d", // Leaving intact if component not replaced
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    borderRight: "1px solid #333",
  },
  navItem: {
    display: "flex",
    alignItems: "center",
    padding: "15px 10px",
    cursor: "pointer",
    borderRadius: "8px",
    marginBottom: "5px",
    color: "#a9a9b2",
  },
  navText: { marginLeft: "15px" },
  logoutButton: {
    backgroundColor: "#444",
    border: "1px solid #555",
    color: "#ff4a55",
    padding: "10px",
    width: "100%",
    borderRadius: "8px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  mainWrapper: { flex: 1, display: "flex", flexDirection: "column" },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "16px 40px",
    background: "rgba(11, 17, 32, 0.8)",
    backdropFilter: "blur(12px)",
    WebkitBackdropFilter: "blur(12px)",
    borderBottom: "1px solid var(--border-color)",
    zIndex: 10,
  },
  headerLeft: { display: "flex", alignItems: "center" },
  searchInput: {
    border: "1px solid var(--border-color)",
    background: "rgba(255, 255, 255, 0.05)",
    color: "var(--text-primary)",
    padding: "12px 20px",
    borderRadius: "24px",
    width: "300px",
    fontSize: "0.95rem",
    outline: "none",
  },
  settingsButton: {
    background: "rgba(255, 255, 255, 0.05)",
    border: "1px solid rgba(255, 255, 255, 0.1)",
    color: "var(--text-primary)",
    padding: "10px 20px",
    borderRadius: "var(--radius-md)",
    cursor: "pointer",
    margin: "0 24px",
    transition: "background var(--transition-fast)",
  },
  avatar: {
    width: "44px",
    height: "44px",
    borderRadius: "50%",
    backgroundColor: "var(--bg-tertiary)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontWeight: "600",
    border: "2px solid var(--accent-primary)",
    color: "var(--accent-primary)",
  },
  backButton: {
    background: "rgba(255, 255, 255, 0.05)",
    border: "1px solid var(--border-color)",
    color: "var(--text-primary)",
    display: "flex",
    alignItems: "center",
    padding: "10px 20px",
    borderRadius: "var(--radius-md)",
    cursor: "pointer",
    textDecoration: "none",
    fontWeight: "500",
    transition: "background var(--transition-fast)",
  },
  mainContent: { padding: "40px", flex: 1, overflowY: "auto" },
  topRow: { display: "flex", gap: "32px", marginBottom: "32px", flexWrap: "wrap" },
  card: {
    background: "rgba(30, 41, 59, 0.4)",
    backdropFilter: "blur(12px)",
    WebkitBackdropFilter: "blur(12px)",
    borderRadius: "var(--radius-lg)",
    border: "1px solid var(--border-color)",
    padding: "32px",
    boxShadow: "0 10px 30px rgba(0, 0, 0, 0.3)",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
  },
  profileCard: {
    flex: 1,
    minWidth: "300px",
    textAlign: "center",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  profileImage: {
    width: "120px",
    height: "120px",
    borderRadius: "50%",
    border: "3px solid var(--accent-primary)",
    marginBottom: "24px",
    padding: "3px",
    objectFit: "cover",
  },
  profileDetailsBox: {
    background: "var(--bg-tertiary)",
    padding: "16px 24px",
    borderRadius: "var(--radius-md)",
    fontSize: "0.95rem",
    textAlign: "left",
    width: "100%",
    border: "1px solid var(--border-color)",
  },
  learningCard: {
    flex: 1,
    minWidth: "300px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    background: "linear-gradient(135deg, rgba(56, 189, 248, 0.1) 0%, rgba(129, 140, 248, 0.1) 100%)",
  },
  languageText: {
    fontSize: "1.6rem",
    margin: "12px 0",
    color: "var(--text-primary)",
    fontWeight: "600",
  },
  subscriptionCard: {
    width: "100%",
  },
  subscriptionHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottom: "1px solid var(--border-color)",
    paddingBottom: "16px",
    marginBottom: "24px",
  },
  activeBadge: {
    background: "rgba(56, 189, 248, 0.1)",
    border: "1px solid var(--accent-primary)",
    color: "var(--accent-primary)",
    padding: "6px 16px",
    borderRadius: "20px",
    fontSize: "0.85rem",
    fontWeight: "600",
  },
  subscriptionInfo: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "32px",
    color: "var(--text-secondary)",
    fontSize: "1.05rem",
    flexWrap: "wrap",
    gap: "20px",
  },
  planFeatures: {
    borderTop: "1px solid var(--border-color)",
    paddingTop: "24px",
    color: "var(--text-secondary)",
  },
  footer: {
    padding: "20px 30px",
    backgroundColor: "#27293d",
    borderTop: "1px solid #333",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  footerLink: { color: "#999", textDecoration: "none", margin: "0 10px" },
  socialIcons: { display: "flex", gap: "10px" },
};

export default PersonalDetails;
