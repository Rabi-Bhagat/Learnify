import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Header from "../components/Dashboard_header";
import Footer from "../components/Footer";
import { FaArrowLeft } from "react-icons/fa";
import { courseAPI } from "../services/api";

// Fallback data if backend is not available
export const fallbackCoursesData = [
  {
    title: "Conversational Spanish",
    subject: "Spanish",
    description:
      "Master everyday Spanish conversations. Focus on practical phrases, cultural insights, and interactive role-playing for real-world scenarios. Build confidence in speaking and understanding.",
    level: "Beginner",
  },
  {
    title: "Business English Fluency",
    subject: "English",
    description:
      "Enhance your professional communication skills. Learn advanced vocabulary for meetings, presentations, and negotiations. Practice writing formal emails and reports with clear and concise language.",
    level: "Intermediate",
  },
  {
    title: "French Cuisine & Culture",
    subject: "French",
    description:
      "Dive into French language through its rich culinary traditions. Learn essential vocabulary for ordering, cooking, and discussing food. Explore regional dialects and historical influences.",
    level: "Beginner",
  },
  {
    title: "Advanced German Grammar",
    subject: "German",
    description:
      "Conquer complex German grammatical structures. Focus on subjunctive mood, passive voice, and advanced sentence constructions. Perfect your writing and achieve native-like fluency in complex texts.",
    level: "Advanced",
  },
  {
    title: "Japanese Kanji & Culture",
    subject: "Japanese",
    description:
      "Explore the fascinating world of Kanji characters and their cultural significance. Learn to read and write common Kanji, and understand their historical context and evolution. Includes basic calligraphy.",
    level: "Beginner",
  },
];

const CourseCard = ({ course, index }) => {
  const getLevelStyle = (level) => {
    const styles = {
      backgroundColor: "#d3d3d3",
      color: "#333",
    };
    if (level === "Beginner") {
      styles.backgroundColor = "#dff0d8";
      styles.color = "#3c763d";
    } else if (level === "Intermediate") {
      styles.backgroundColor = "#d9edf7";
      styles.color = "#31708f";
    } else if (level === "Advanced") {
      styles.backgroundColor = "#f2dede";
      styles.color = "#a94442";
    }
    return styles;
  };

  return (
    <div style={styles.card}>
      <div style={styles.cardImage}></div>
      <div style={styles.cardContent}>
        <h3 style={styles.cardTitle}>{course.title}</h3>
        <h4 style={styles.cardSubject}>{course.subject}</h4>
        <p style={styles.cardDescription}>{course.description}</p>
        <span style={{ ...styles.levelTag, ...getLevelStyle(course.level) }}>
          {course.level}
        </span>
        <div style={styles.cardActions}>
          <Link
            to={`/courses/enroll/${index}`}
            style={{ textDecoration: "none", flex: 1 }}
          >
            <button style={styles.enrollButton}>Enroll Now</button>
          </Link>
          <Link
            to={`/courses/details/${index}`}
            style={{ textDecoration: "none", flex: 1 }}
          >
            <button style={styles.detailsButton}>View Details</button>
          </Link>
        </div>
      </div>
    </div>
  );
};

//  Main Page Component
const CoursesPage = () => {
  const [courses, setCourses] = useState(fallbackCoursesData);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const data = await courseAPI.getAllCourses();
        if (data && data.courses && data.courses.length > 0) {
          setCourses(data.courses);
          localStorage.setItem('courses', JSON.stringify(data.courses));
        } else {
          localStorage.setItem('courses', JSON.stringify(fallbackCoursesData));
        }
      } catch (error) {
        console.log("Using fallback course data:", error.message);
        localStorage.setItem('courses', JSON.stringify(fallbackCoursesData));
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  if (loading) {
    return (
      <div style={styles.pageContainer}>
        <Header />
        <main style={styles.mainContent}>
          <div style={{ color: "#fff", textAlign: "center", padding: "50px" }}>
            Loading courses...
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
        <Link to="/dashboard" style={styles.backButton}>
          <FaArrowLeft style={{ marginRight: "8px" }} /> Back
        </Link>
        <div style={styles.courseGrid}>
          {courses.map((course, index) => (
            <CourseCard key={index} course={course} index={index} />
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
};

//  Styles
const styles = {
  pageContainer: {
    display: "flex",
    flexDirection: "column",
    minHeight: "100vh",
    background: "var(--bg-primary)",
    fontFamily: "Inter, sans-serif"
  },

  mainContent: { flex: 1, padding: "40px" },
  courseGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
    gap: "32px",
  },
  card: {
    background: "rgba(30, 41, 59, 0.4)",
    backdropFilter: "blur(12px)",
    WebkitBackdropFilter: "blur(12px)",
    borderRadius: "var(--radius-lg)",
    overflow: "hidden",
    border: "1px solid var(--border-color)",
    boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.5)",
    display: "flex",
    flexDirection: "column",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
  },
  cardImage: { 
    height: "200px", 
    background: "linear-gradient(135deg, var(--bg-tertiary) 0%, rgba(56, 189, 248, 0.1) 100%)",
    borderBottom: "1px solid var(--border-color)"
  },
  cardContent: {
    padding: "24px",
    flex: 1,
    display: "flex",
    flexDirection: "column",
  },
  cardTitle: { margin: "0 0 8px 0", color: "var(--text-primary)", fontSize: "1.4rem" },
  cardSubject: { margin: "0 0 16px 0", color: "var(--accent-primary)", fontWeight: "600" },
  cardDescription: {
    fontSize: "0.95rem",
    color: "var(--text-secondary)",
    flex: 1,
    lineHeight: 1.6,
  },
  levelTag: {
    padding: "6px 12px",
    borderRadius: "16px",
    fontSize: "0.85rem",
    fontWeight: "600",
    alignSelf: "flex-start",
    margin: "16px 0",
    border: "1px solid rgba(255, 255, 255, 0.1)"
  },
  cardActions: { display: "flex", gap: "12px", marginTop: "auto" },
  enrollButton: {
    width: "100%",
    background: "linear-gradient(to right, var(--accent-primary), var(--accent-secondary))",
    color: "#fff",
    border: "none",
    padding: "12px",
    borderRadius: "var(--radius-md)",
    cursor: "pointer",
    fontWeight: "600",
    boxShadow: "0 4px 14px 0 rgba(56, 189, 248, 0.39)",
    transition: "transform 0.2s ease, box-shadow 0.2s ease",
  },
  detailsButton: {
    width: "100%",
    backgroundColor: "transparent",
    color: "var(--text-primary)",
    border: "1px solid var(--border-color)",
    padding: "12px",
    borderRadius: "var(--radius-md)",
    cursor: "pointer",
    fontWeight: "600",
    transition: "background var(--transition-fast)",
  },

  backButton: {
    background: "rgba(255, 255, 255, 0.05)",
    border: "1px solid var(--border-color)",
    color: "var(--text-primary)",
    padding: "10px 20px",
    borderRadius: "var(--radius-md)",
    cursor: "pointer",
    marginBottom: "24px",
    display: "inline-flex",
    alignItems: "center",
    textDecoration: "none",
    fontWeight: "500",
    transition: "background var(--transition-fast)",
  },
};

export default CoursesPage;
