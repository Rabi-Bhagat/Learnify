import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import InfoCard from "../components/Infocard";
import Footer from "../components/Footer";
import HeroSection from "../components/HeroSection";

import {
  FaBookOpen,
  FaUserFriends,
  FaComments,
  FaGlobe,
  FaLink,
  FaUserPlus,
  FaKey,
  FaFacebook,
  FaLinkedin,
  FaTwitter,
} from "react-icons/fa";

const WhyChooseUs = () => (
  <section style={styles.sectionLight}>
    <h2 style={styles.sectionTitle}>Why choose Learnify?</h2>
    <p style={styles.sectionSubtitle}>
      We provide a unique, interactive environment where language learning comes
      alive through real-time communication.
    </p>
    <div style={styles.cardContainer}>
      <InfoCard
        icon={<FaBookOpen size={30} />}
        title="Learn Authentically"
        text="Choose what you want to learn, from textbooks to articles and videos about your passions, with content updated daily."
      />
      <InfoCard
        icon={<FaUserFriends size={30} />}
        title="Practice & Grow"
        text="Improve your fluency with our global community of native speakers. It's the most effective way to learn a language."
      />
      <InfoCard
        icon={<FaComments size={30} />}
        title="Flexible & Convenient"
        text="Schedule lessons or chat on the go with tutors anywhere, anytime, and on any device you want."
      />
    </div>
  </section>
);

const HowItWorks = () => (
  <section style={styles.sectionLight}>
    <h2 style={styles.sectionTitle}>How Learnify Works</h2>
    <p style={styles.sectionSubtitle}>
      It's simple to get started. Just follow these easy steps to begin your
      language journey.
    </p>
    <div style={styles.cardContainer}>
      <InfoCard
        icon={<FaGlobe size={30} />}
        title="Choose Your Language"
        text="Select from a wide array of languages you want to learn or practice with our global community."
      />
      <InfoCard
        icon={<FaUserFriends size={30} />}
        title="Find Your Partner"
        text="Browse profiles of native speakers matching your learning style and interests."
      />
      <InfoCard
        icon={<FaLink size={30} />}
        title="Start Connecting"
        text="Instantly schedule video call lessons, share insights, and track your progress."
      />
    </div>
  </section>
);

const ReadyToStart = () => (
  <section style={styles.sectionLight}>
    <h2 style={styles.sectionTitle}>Ready to Start Your Language Journey?</h2>
    <p style={styles.sectionSubtitle}>
      Join thousands of learners and native speakers connecting and growing
      together.
    </p>
    <div style={styles.buttonContainer}>
      <Link to="/Signup">
        <button style={{ ...styles.ctaButton, ...styles.ctaButtonPrimary }}>
          <FaUserPlus style={{ marginRight: "8px" }} /> Sign Up
        </button>
      </Link>

      <Link to="/login">
        <button style={{ ...styles.ctaButton, ...styles.ctaButtonSecondary }}>
          <FaKey style={{ marginRight: "8px" }} /> Log In to Your Account
        </button>
      </Link>
    </div>
  </section>
);

const Home = () => {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <WhyChooseUs />
        <HowItWorks />
        <ReadyToStart />
      </main>
      <Footer />
    </>
  );
};

export default Home;

const styles = {
  heroContainer: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "60px 80px",
    background: "linear-gradient(135deg, var(--bg-primary) 0%, var(--bg-tertiary) 100%)",
    minHeight: "80vh",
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
    fontWeight: "700",
    boxShadow: "0 4px 20px 0 rgba(56, 189, 248, 0.4)",
    transition: "transform 0.2s, box-shadow 0.2s",
  },
  heroImage: {
    width: "500px",
    height: "auto",
    borderRadius: "var(--radius-lg)",
    boxShadow: "0 20px 40px rgba(0, 0, 0, 0.4)",
    border: "1px solid var(--border-color)",
  },

  sectionLight: {
    backgroundColor: "var(--bg-secondary)",
    padding: "80px 40px",
    textAlign: "center",
    borderBottom: "1px solid var(--border-color)",
  },
  sectionTitle: {
    fontSize: "2.5rem",
    marginBottom: "16px",
    color: "var(--text-primary)",
    fontWeight: "700",
    letterSpacing: "-0.5px"
  },
  sectionSubtitle: {
    fontSize: "1.2rem",
    color: "var(--text-secondary)",
    maxWidth: "800px",
    margin: "0 auto 60px auto",
  },

  cardContainer: {
    display: "flex",
    justifyContent: "center",
    gap: "30px",
    flexWrap: "wrap",
  },
  card: {
    background: "rgba(30, 41, 59, 0.4)",
    backdropFilter: "blur(12px)",
    WebkitBackdropFilter: "blur(12px)",
    padding: "40px 30px",
    borderRadius: "var(--radius-lg)",
    border: "1px solid var(--border-color)",
    boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.5)",
    maxWidth: "340px",
    textAlign: "center",
    flex: 1,
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
  },
  iconCircle: {
    background: "rgba(56, 189, 248, 0.1)",
    color: "var(--accent-primary)",
    width: "70px",
    height: "70px",
    borderRadius: "50%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    margin: "0 auto 24px auto",
    border: "1px solid rgba(56, 189, 248, 0.2)",
    boxShadow: "0 0 20px rgba(56, 189, 248, 0.15)",
  },
  cardTitle: {
    fontSize: "1.4rem",
    marginBottom: "12px",
    color: "var(--text-primary)",
    fontWeight: "600"
  },
  cardText: {
    fontSize: "1rem",
    color: "var(--text-secondary)",
    lineHeight: 1.6,
  },

  buttonContainer: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    marginTop: "40px",
  },
  ctaButton: {
    display: "flex",
    alignItems: "center",
    padding: "15px 32px",
    fontSize: "1rem",
    borderRadius: "var(--radius-md)",
    cursor: "pointer",
    fontWeight: "600",
    transition: "all var(--transition-fast)",
  },
  ctaButtonPrimary: {
    background: "linear-gradient(to right, var(--accent-primary), var(--accent-secondary))",
    border: "none",
    color: "white",
    boxShadow: "0 4px 20px 0 rgba(56, 189, 248, 0.4)",
  },
  ctaButtonSecondary: {
    backgroundColor: "transparent",
    color: "var(--text-primary)",
    border: "1px solid var(--border-color)",
  },
};
