import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

const About = () => {
  return (
    <div style={styles.pageWrapper}>
      <Navbar />
      <main style={styles.container}>
        <div style={styles.card}>
          <h1 style={styles.title}>About Learnify</h1>
          <p style={styles.text}>
            Welcome to Learnify, the place where language learning transcends
            borders. Our mission is to create a global community where anyone,
            anywhere, can master a new language by connecting with native
            speakers.
          </p>
          <p style={styles.text}>
            We believe that the most effective way to become fluent is through
            authentic, real-world conversation. Our platform is designed to
            facilitate that connection, providing tools for video chats, lesson
            scheduling, and collaborative practice in a flexible and supportive
            environment.
          </p>
          <h2 style={styles.subtitle}>Our Vision</h2>
          <p style={styles.text}>
            To break down language barriers and foster cultural understanding by
            making language education accessible, engaging, and effective for
            everyone.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
};

const styles = {
  pageWrapper: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    backgroundColor: "var(--bg-primary)",
  },
  container: {
    flex: 1,
    padding: "110px 24px 60px",
    maxWidth: "900px",
    width: "100%",
    margin: "0 auto",
    lineHeight: 1.7,
  },
  card: {
    background: "rgba(30, 41, 59, 0.4)",
    border: "1px solid var(--border-color)",
    borderRadius: "var(--radius-lg)",
    padding: "40px",
  },
  title: {
    fontSize: "2.5rem",
    color: "var(--text-primary)",
    borderBottom: "2px solid var(--accent-primary)",
    paddingBottom: "12px",
    marginBottom: "24px",
  },
  subtitle: {
    fontSize: "1.75rem",
    color: "var(--text-primary)",
    marginTop: "32px",
    marginBottom: "12px",
  },
  text: {
    fontSize: "1.05rem",
    color: "var(--text-secondary)",
    marginBottom: "16px",
  },
};

export default About;
