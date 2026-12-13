import React from "react";
import { Link } from "react-router-dom";
import { FaHistory, FaCommentDots, FaPencilAlt } from "react-icons/fa";
import hirdentImage from "../assets/hirdent.jpg";

const statCards = [
  {
    icon: <FaHistory size={24} />,
    title: "Sessions completed",
    subtitle: "View your history...",
  },
  {
    icon: <FaCommentDots size={24} />,
    title: "Unread messages",
    subtitle: "Catch up on your conversation",
  },
  {
    icon: <FaPencilAlt size={24} />,
    title: "Pending your reviews",
    subtitle: "Share your feedback...",
  },
];

const pricingPlans = [
  {
    title: "Basic Learner",
    price: "$9.99/month",
    features: [
      "Access to 5 Unique courses",
      "Free study materials",
      "Core language exercises",
    ],
  },
  {
    title: "Pro Learner",
    price: "$19.99/month",
    features: [
      "Access to 15 Unique courses",
      "Unlimited 1-on-1 practice",
      "Priority tutor matching",
    ],
  },
  {
    title: "Premium Learner",
    price: "$29.99/month",
    features: [
      "Unlimited access to all courses",
      "Dedicated 1-on-1 tutoring",
      "Verified certificates",
    ],
  },
];

const languages = [
  "English",
  "Japanese",
  "Spanish",
  "German",
  "Korean",
  "Italian",
];

const DashboardMainComponent = () => {
  const displayName = localStorage.getItem("userName") || "Hirdent Rajbanshi";

  return (
    <main style={styles.mainContent}>
      {/* User Profile Card */}
      <Link to="/personalDetails" style={styles.profileLink}>
        <div style={{ ...styles.card, ...styles.profileCard }}>
          <img src={hirdentImage} alt="User" style={styles.profileImage} />
          <div>
            <h6>{displayName}</h6>
            <h6>Fluent in : Nepali and Bhojpuri</h6>
            <h6>Learning : Spanish</h6>
            <h6>1 Session Completed</h6>
          </div>
        </div>
      </Link>

    {/* Gamification / Progress Overview (New Feature) */}
    <section style={styles.gamificationSection}>
      <div style={{...styles.card, ...styles.gamificationCard}}>
        <div style={styles.gamiItem}>
          <div style={styles.gamiIcon}>🔥</div>
          <div>
            <h5 style={styles.gamiTitle}>Daily Streak</h5>
            <h2 style={styles.gamiValue}>12 Days</h2>
          </div>
        </div>
        <div style={styles.gamiItem}>
          <div style={styles.gamiIcon}>⭐️</div>
          <div>
            <h5 style={styles.gamiTitle}>Total XP</h5>
            <h2 style={styles.gamiValue}>2,450 XP</h2>
          </div>
        </div>
        <div style={styles.gamiItem}>
          <div style={styles.gamiIcon}>🎯</div>
          <div>
            <h5 style={styles.gamiTitle}>Daily Goal</h5>
            <h2 style={styles.gamiValue}>45/60 Min</h2>
          </div>
        </div>
      </div>
    </section>

    {/* Stat Cards */}
    <section style={styles.gridThree}>
      {statCards.map((card, index) => (
        <div key={index} style={styles.card}>
          <div style={{color: "var(--accent-primary)", marginBottom: "16px"}}>{card.icon}</div>
          <h4 style={{fontSize: "1.2rem", marginBottom: "8px"}}>{card.title}</h4>
          <p style={{ color: "var(--text-secondary)" }}>{card.subtitle}</p>
        </div>
      ))}
    </section>

    {/* pricing plan */}
    <section style={styles.gridThree}>
      {pricingPlans.map((plan, index) => (
        <div key={index} style={{ ...styles.card, ...styles.pricingCard }}>
          <h4>{plan.title}</h4>
          <h2 style={styles.price}>{plan.price}</h2>
          <ul style={styles.featuresList}>
            {plan.features.map((feature, i) => (
              <li key={i}>{feature}</li>
            ))}
          </ul>
          <Link to={`/plan/${index}`} style={{ textDecoration: "none" }}>
            <button style={styles.selectPlanButton}>Select This Plan</button>
          </Link>
        </div>
      ))}
    </section>

    {/* Language Grid */}
    <section style={styles.gridThree}>
      {languages.map((lang, index) => (
        <div key={index} style={{ ...styles.card, ...styles.languageCard }}>
          <h4>{lang}</h4>
        </div>
      ))}
    </section>
  </main>
  );
};

// Styles for the component
const styles = {
  mainContent: {
    padding: "32px",
    flex: 1,
    color: "var(--text-primary)",
    fontFamily: "Inter, sans-serif"
  },
  gridThree: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "24px",
    marginBottom: "32px",
  },
  card: {
    background: "rgba(30, 41, 59, 0.4)",
    backdropFilter: "blur(12px)",
    WebkitBackdropFilter: "blur(12px)",
    padding: "24px",
    borderRadius: "var(--radius-lg)",
    border: "1px solid var(--border-color)",
    boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.5)",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
  },
  gamificationSection: {
    marginBottom: "32px",
  },
  gamificationCard: {
    background: "linear-gradient(135deg, rgba(56, 189, 248, 0.1) 0%, rgba(129, 140, 248, 0.1) 100%)",
    border: "1px solid rgba(56, 189, 248, 0.2)",
    display: "flex",
    justifyContent: "space-around",
    alignItems: "center",
    padding: "32px",
    flexWrap: "wrap",
    gap: "20px"
  },
  gamiItem: {
    display: "flex",
    alignItems: "center",
    gap: "16px",
  },
  gamiIcon: {
    fontSize: "2.5rem",
    background: "rgba(255, 255, 255, 0.05)",
    width: "60px",
    height: "60px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "50%",
    border: "1px solid var(--border-color)",
  },
  gamiTitle: {
    color: "var(--text-secondary)",
    fontSize: "0.9rem",
    textTransform: "uppercase",
    letterSpacing: "1px",
    marginBottom: "4px",
    fontWeight: "600",
  },
  gamiValue: {
    color: "var(--text-primary)",
    fontSize: "1.8rem",
    fontWeight: "700",
    margin: 0,
  },
  profileLink: {
    textDecoration: "none",
    color: "inherit",
  },
  profileCard: {
    display: "flex",
    alignItems: "center",
    gap: "20px",
    marginBottom: "32px",
    cursor: "pointer",
    background: "var(--bg-tertiary)",
    padding: "24px",
    borderRadius: "var(--radius-lg)",
    border: "1px solid var(--border-color)",
    transition: "all var(--transition-fast)",
  },
  profileImage: {
    width: "80px",
    height: "80px",
    borderRadius: "50%",
    objectFit: "cover",
    border: "2px solid var(--accent-primary)",
    padding: "2px",
  },
  pricingCard: {
    textAlign: "center",
  },
  price: {
    margin: "12px 0",
    fontSize: "2.2rem",
    fontWeight: "700",
    color: "var(--text-primary)",
  },
  featuresList: {
    listStyle: "none",
    padding: 0,
    margin: "24px 0",
    color: "var(--text-secondary)",
    lineHeight: 1.8,
  },
  selectPlanButton: {
    background: "linear-gradient(to right, var(--accent-primary), var(--accent-secondary))",
    color: "#fff",
    border: "none",
    padding: "14px 25px",
    borderRadius: "var(--radius-md)",
    cursor: "pointer",
    width: "100%",
    fontWeight: "600",
    boxShadow: "0 4px 14px 0 rgba(56, 189, 248, 0.39)",
    transition: "all var(--transition-fast)",
  },
  languageCard: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100px",
    fontSize: "1.1rem",
    fontWeight: "500",
  },
};

export default DashboardMainComponent;
