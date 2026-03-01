import React from "react";
import { Link } from "react-router-dom";
import PersonalDetails from "./PersonalDetails";
import Sidebar from "../components/Sidebar";
import DashboardHeader from "../components/Dashboard_header";
import Footer from "../components/Footer";
import DashboardMainComponent from "../components/Dashboardmaincomponent";
import {
  FaTachometerAlt,
  FaBook,
  FaChalkboardTeacher,
  FaEnvelope,
  FaStar,
  FaSignOutAlt,
  FaHistory,
  FaCommentDots,
  FaPencilAlt,
  FaFacebook,
  FaLinkedin,
  FaTwitter,
} from "react-icons/fa";

const navLinks = [
  { to: "/courses", icon: <FaBook />, text: "Courses" },
  { to: "/live-class", icon: <FaChalkboardTeacher />, text: "Live Class room" },
  { to: "/messages", icon: <FaEnvelope />, text: "Messages" },
  { to: "/reviews", icon: <FaStar />, text: "Reviews" },
];

const statCards = [
  {
    icon: <FaHistory />,
    title: "Sessions completed",
    subtitle: "View your history...",
  },
  {
    icon: <FaCommentDots />,
    title: "Unread messages",
    subtitle: "Catch up on your conversation",
  },
  {
    icon: <FaPencilAlt />,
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
      "Community forum access",
      "Monthly language tips",
    ],
  },
  {
    title: "Pro Learner",
    price: "$19.99/month",
    features: [
      "Access to 5 Unique courses",
      "Free study materials",
      "Core language exercises",
      "Community forum access",
      "Monthly language tips",
    ],
  },
  {
    title: "Pro Learner",
    price: "$29.99/month",
    features: [
      "Access to 5 Unique courses",
      "Free study materials",
      "Core language exercises",
      "Community forum access",
      "Monthly language tips",
    ],
  },
];

const languages = [
  "English",
  "Japan",
  "Spainsh",
  "German",
  "Korean",
  "Italian",
  "French",
  "Romanian",
  "Russian",
];

// The main Dashboard component that brings everything together
const Dashboard = () => {
  return (
    <div style={styles.dashboardContainer}>
      <Sidebar />
      <div style={styles.mainWrapper}>
        <DashboardHeader />
        <DashboardMainComponent />
        <Footer />
      </div>
    </div>
  );
};

// Centralized styles object
const styles = {
  dashboardContainer: {
    display: "flex",
    background: "var(--bg-primary)",
    color: "var(--text-primary)",
    minHeight: "100vh",
    fontFamily: "Inter, sans-serif",
  },

  navItem: {
    display: "flex",
    alignItems: "center",
    padding: "15px 12px",
    listStyle: "none",
    cursor: "pointer",
    borderRadius: "var(--radius-md)",
    color: "var(--text-secondary)",
    transition: "all var(--transition-fast)",
    marginBottom: "4px",
  },
  navItemActive: {
    display: "flex",
    alignItems: "center",
    padding: "15px 12px",
    listStyle: "none",
    borderRadius: "var(--radius-md)",
    background: "rgba(56, 189, 248, 0.1)",
    color: "var(--accent-primary)",
    border: "1px solid rgba(56, 189, 248, 0.2)",
    marginBottom: "4px",
  },
  navText: {
    marginLeft: "15px",
    fontWeight: "500",
  },
  logoutButton: {
    background: "transparent",
    border: "1px solid rgba(239, 68, 68, 0.3)",
    color: "var(--error-color)",
    padding: "12px",
    width: "100%",
    borderRadius: "var(--radius-md)",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    transition: "all var(--transition-fast)",
  },
  mainWrapper: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    background: "var(--bg-secondary)",
  },

  mainContent: {
    padding: "32px",
    overflowY: "auto",
    flex: 1,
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
    padding: "20px",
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

export default Dashboard;
