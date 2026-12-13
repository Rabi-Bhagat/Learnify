import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { fallbackCoursesData } from "./Course";
import Header from "../components/Dashboard_header";
import Footer from "../components/Footer";

const Enroll = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");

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

    const userName = localStorage.getItem("userName");
    const userEmail = localStorage.getItem("userEmail");
    if (userName) setFullName(userName);
    if (userEmail) setEmail(userEmail);
  }, [id]);

  const handleEnrollment = async (e) => {
    e.preventDefault();
    try {
      const existing = JSON.parse(localStorage.getItem("enrolledCourses") || "[]");
      const alreadyEnrolled = existing.some((item) => item.title === course.title);
      if (!alreadyEnrolled) {
        existing.push({
          id,
          title: course.title,
          subject: course.subject,
          enrolledAt: new Date().toISOString(),
        });
        localStorage.setItem("enrolledCourses", JSON.stringify(existing));
      }
      alert(`Successfully enrolled in ${course.title}!`);
      navigate("/dashboard");
    } catch (error) {
      alert("Enrollment failed. Please try again.");
    }
  };

  if (loading) {
    return (
      <div style={{ padding: 24, color: "#fff", background: "#1e1e2d", minHeight: "100vh" }}>
        <Header />
        <main style={{ padding: 24 }}>Loading...</main>
        <Footer />
      </div>
    );
  }

  if (!course)
    return (
      <div
        style={{
          padding: 24,
          color: "#fff",
          background: "#1e1e2d",
          minHeight: "100vh",
        }}
      >
        <Header />
        <main style={{ padding: 24 }}>
          <p>Course not found.</p>
          <Link to="/courses">Back to courses</Link>
        </main>
        <Footer />
      </div>
    );

  return (
    <div
      style={{
        padding: 24,
        color: "#fff",
        background: "#1e1e2d",
        minHeight: "100vh",
      }}
    >
      <Header />
      <main
        style={{
          maxWidth: 900,
          margin: "24px auto",
          background: "#27293d",
          padding: 20,
          borderRadius: 8,
        }}
      >
        <h2>Enroll: {course.title}</h2>
        <p>
          <strong>Subject:</strong> {course.subject}
        </p>
        <p>
          <strong>Level:</strong> {course.level}
        </p>
        <p>{course.description}</p>

        <h3>Enrollment</h3>
        <p>Fill details and confirm enrollment:</p>
        <form onSubmit={handleEnrollment}>
          <input 
            placeholder="Full name" 
            required 
            style={inputStyle}
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />
          <input 
            placeholder="Email" 
            type="email" 
            required 
            style={inputStyle}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button style={buttonStyle} type="submit">
            Confirm Enrollment
          </button>
        </form>

        <div style={{ marginTop: 12 }}>
          <Link to="/courses" style={{ color: "#9ecbff" }}>
            Back to courses
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
};

const inputStyle = {
  display: "block",
  width: "100%",
  padding: 10,
  marginBottom: 10,
  borderRadius: 6,
  border: "1px solid #3a3a5a",
  background: "#1e1e2d",
  color: "#fff",
};
const buttonStyle = {
  background: "#007bff",
  color: "#fff",
  padding: "10px 16px",
  border: "none",
  borderRadius: 6,
  cursor: "pointer",
};

export default Enroll;
