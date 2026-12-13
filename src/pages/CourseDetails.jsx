import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { fallbackCoursesData } from "./Course";
import Header from "../components/Dashboard_header";
import Footer from "../components/Footer";

const CourseDetails = () => {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let courses = fallbackCoursesData;
    try {
      const storedCourses = localStorage.getItem("courses");
      if (storedCourses) {
        const parsed = JSON.parse(storedCourses);
        if (Array.isArray(parsed) && parsed.length > 0) {
          courses = parsed;
        }
      }
    } catch {
      courses = fallbackCoursesData;
    }

    const index = Number(id);
    const found = Number.isInteger(index) && index >= 0 ? courses[index] : null;
    setCourse(
      found
        ? {
            ...found,
            subject: found.subject || found.category || "Language",
            description: found.description || found.discription || "",
            level: found.level || "All Levels",
          }
        : null
    );
    setLoading(false);
  }, [id]);

  if (loading) {
    return (
      <div style={{ padding: 24, color: "#fff", background: "#1e1e2d", minHeight: "100vh" }}>
        <Header />
        <main style={{ padding: 24 }}>Loading...</main>
        <Footer />
      </div>
    );
  }

  if (!course) {
    return (
      <div style={styles.pageContainer}>
        <Header />
        <main style={styles.mainContent}>
          <div style={styles.notFoundCard}>
            <h2>Course not found.</h2>
            <Link to="/courses" style={styles.backLink}>Back to courses</Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div style={styles.pageContainer}>
      <Header />
      <main style={styles.mainContent}>
        <div style={styles.detailsCard}>
          <div style={styles.headerSection}>
            <span style={styles.levelTag}>{course.level}</span>
            <h2 style={styles.title}>{course.title}</h2>
            <p style={styles.subject}>Subject: <span>{course.subject}</span></p>
          </div>
          
          <div style={styles.descriptionSection}>
            <p style={styles.description}>{course.description}</p>
          </div>

          <div style={styles.curriculumSection}>
            <h3 style={styles.sectionTitle}>What you'll learn</h3>
            <ul style={styles.learningList}>
              <li style={styles.listItem}>Topic 1 — Core fundamentals and terminology</li>
              <li style={styles.listItem}>Topic 2 — Practical application and exercises</li>
              <li style={styles.listItem}>Topic 3 — Advanced conversation techniques</li>
            </ul>
          </div>

          <div style={styles.actionSection}>
            <Link to={`/courses/enroll/${id}`} style={{ textDecoration: "none" }}>
              <button style={styles.enrollButton}>
                Enroll Now
              </button>
            </Link>
            <Link to="/courses" style={styles.backLink}>
              Back to courses
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

// Centralized premium styles
const styles = {
  pageContainer: {
    display: "flex",
    flexDirection: "column",
    minHeight: "100vh",
    background: "var(--bg-primary)",
    fontFamily: "Inter, sans-serif",
  },
  mainContent: {
    flex: 1,
    padding: "40px",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
  },
  notFoundCard: {
    background: "rgba(30, 41, 59, 0.4)",
    backdropFilter: "blur(12px)",
    WebkitBackdropFilter: "blur(12px)",
    padding: "40px",
    borderRadius: "var(--radius-lg)",
    border: "1px solid var(--border-color)",
    textAlign: "center",
    color: "var(--text-primary)",
  },
  detailsCard: {
    width: "100%",
    maxWidth: "900px",
    background: "rgba(30, 41, 59, 0.4)",
    backdropFilter: "blur(12px)",
    WebkitBackdropFilter: "blur(12px)",
    padding: "40px",
    borderRadius: "var(--radius-xl)",
    border: "1px solid var(--border-color)",
    boxShadow: "0 20px 40px rgba(0, 0, 0, 0.4)",
    color: "var(--text-primary)",
  },
  headerSection: {
    borderBottom: "1px solid var(--border-color)",
    paddingBottom: "24px",
    marginBottom: "24px",
  },
  levelTag: {
    display: "inline-block",
    padding: "6px 16px",
    borderRadius: "20px",
    fontSize: "0.85rem",
    fontWeight: "600",
    background: "rgba(56, 189, 248, 0.1)",
    color: "var(--accent-primary)",
    border: "1px solid rgba(56, 189, 248, 0.2)",
    marginBottom: "16px",
  },
  title: {
    fontSize: "2.5rem",
    fontWeight: "700",
    margin: "0 0 12px 0",
    letterSpacing: "-0.5px",
  },
  subject: {
    fontSize: "1.1rem",
    color: "var(--text-secondary)",
    margin: 0,
  },
  descriptionSection: {
    marginBottom: "32px",
  },
  description: {
    fontSize: "1.1rem",
    lineHeight: 1.8,
    color: "var(--text-secondary)",
  },
  curriculumSection: {
    background: "var(--bg-tertiary)",
    padding: "24px",
    borderRadius: "var(--radius-md)",
    marginBottom: "32px",
    border: "1px solid var(--border-color)",
  },
  sectionTitle: {
    fontSize: "1.3rem",
    fontWeight: "600",
    marginBottom: "16px",
    color: "var(--text-primary)",
  },
  learningList: {
    listStyleType: "none",
    padding: 0,
    margin: 0,
  },
  listItem: {
    padding: "12px 0",
    borderBottom: "1px solid rgba(255, 255, 255, 0.05)",
    color: "var(--text-secondary)",
    display: "flex",
    alignItems: "center",
  },
  actionSection: {
    display: "flex",
    alignItems: "center",
    gap: "24px",
    marginTop: "12px",
  },
  enrollButton: {
    background: "linear-gradient(to right, var(--accent-primary), var(--accent-secondary))",
    color: "white",
    border: "none",
    padding: "14px 32px",
    borderRadius: "var(--radius-md)",
    fontSize: "1.1rem",
    fontWeight: "600",
    cursor: "pointer",
    boxShadow: "0 4px 20px 0 rgba(56, 189, 248, 0.4)",
    transition: "transform 0.2s, box-shadow 0.2s",
  },
  backLink: {
    color: "var(--text-secondary)",
    textDecoration: "none",
    fontWeight: "500",
    transition: "color var(--transition-fast)",
  },
};

export default CourseDetails;
