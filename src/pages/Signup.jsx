import React, { useState } from "react";
import { FaUser, FaEnvelope, FaLock } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { authAPI } from "../services/api";

const Signup = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (password.length < 5) {
      setError("Password must be at least 5 characters long.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const data = await authAPI.signup(username, email, password);
      
      if (data.message === "OTP sent to your email") {
        // Show OTP verification message
        alert("Please check your email for OTP verification code");
        // For now, redirect to login
        navigate("/login");
      } else if (data.accessToken) {
        localStorage.setItem("userToken", data.accessToken);
        localStorage.setItem("refreshToken", data.refreshToken);
        localStorage.setItem("userId", data.userId);
        localStorage.setItem("userName", username);
        navigate("/dashboard");
      }
    } catch (error) {
      if (error.message.includes("already exists")) {
        setError("This email address is already in use.");
      } else if (error.message.includes("valid email")) {
        setError("Please enter a valid email address.");
      } else {
        setError(error.message || "Failed to create an account. Please try again.");
      }
      console.error("Signup error:", error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      {/* Left Panel with Image */}
      <div style={styles.leftPanel}>
        <h1 style={styles.logoText}>Learnify.</h1>
        <p style={styles.tagline}>Unlock your language potential today</p>
      </div>

      {/* Right Panel with Form */}
      <div style={styles.rightPanel}>
        <div style={styles.formContainer}>
          <h2 style={styles.title}>Create Your Account</h2>

          {error && <div style={styles.error}>{error}</div>}

          <form onSubmit={handleSubmit}>
            <div style={styles.inputGroup}>
              <label style={styles.label}>
                <FaUser style={styles.icon} /> Username
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                style={styles.input}
                required
                disabled={loading}
              />
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>
                <FaEnvelope style={styles.icon} /> Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={styles.input}
                required
                disabled={loading}
              />
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>
                <FaLock style={styles.icon} /> Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={styles.input}
                required
                disabled={loading}
                minLength="6"
              />
            </div>

            <button
              type="submit"
              style={styles.signupButton} // Using the new style
              disabled={loading}
            >
              {loading ? "Creating Account..." : "Sign Up"}
            </button>
          </form>

          {/* Use styles from the Login.jsx styles object */}
          <p style={styles.signupText}>
            Already have an account?{" "}
            <Link to="/login" style={styles.signupLink}>
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

// Styles from your Login.jsx file, with 'signupButton' added
const styles = {
  container: { 
    display: "flex", 
    minHeight: "100vh", 
    background: "var(--bg-secondary)", 
    fontFamily: "Inter, sans-serif"
  },
  leftPanel: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: 40,
    background: "linear-gradient(135deg, var(--bg-primary) 0%, var(--bg-tertiary) 100%)",
    borderRight: "1px solid var(--border-color)",
  },
  logoText: {
    color: "var(--text-primary)", 
    fontSize: "3.5rem", 
    fontWeight: "700",
    letterSpacing: "-1.5px",
    background: "-webkit-linear-gradient(45deg, var(--accent-primary), var(--accent-secondary))",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    marginBottom: "1rem"
  },
  tagline: {
    color: "var(--text-secondary)",
    fontSize: "1.2rem",
    fontWeight: "400"
  },
  rightPanel: {
    width: "100%",
    maxWidth: 600,
    padding: 60,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  formContainer: {
    width: "100%",
    background: "rgba(30, 41, 59, 0.4)",
    backdropFilter: "blur(12px)",
    WebkitBackdropFilter: "blur(12px)",
    padding: 48,
    borderRadius: "var(--radius-lg)",
    border: "1px solid var(--border-color)",
    boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
    color: "var(--text-primary)",
  },
  title: { 
    marginBottom: 32, 
    fontSize: "2rem",
    fontWeight: "600",
    letterSpacing: "-0.5px"
  },
  inputGroup: { marginBottom: 20 },
  label: { 
    display: "block", 
    marginBottom: 8, 
    color: "var(--text-secondary)",
    fontSize: "0.95rem",
    fontWeight: "500"
  },
  input: {
    width: "100%",
    padding: "14px 16px",
    borderRadius: "var(--radius-md)",
    border: "1px solid rgba(255, 255, 255, 0.1)",
    background: "rgba(15, 23, 42, 0.6)",
    color: "var(--text-primary)",
    fontSize: "1rem",
    transition: "all var(--transition-fast)",
  },
  icon: { marginRight: 10, color: "var(--text-secondary)", verticalAlign: "bottom" },
  signupButton: {
    width: "100%",
    padding: "16px",
    borderRadius: "var(--radius-md)",
    background: "linear-gradient(to right, var(--accent-primary), var(--accent-secondary))",
    color: "#fff",
    border: "none",
    cursor: "pointer",
    marginTop: 12,
    fontSize: "1rem",
    fontWeight: "600",
    boxShadow: "0 4px 14px 0 rgba(56, 189, 248, 0.39)",
    transition: "all var(--transition-fast)",
  },
  signupText: { marginTop: 32, color: "var(--text-secondary)", textAlign: "center" },
  signupLink: { color: "var(--accent-primary)", fontWeight: "500", marginLeft: 4 },
  error: {
    backgroundColor: "rgba(239, 68, 68, 0.1)",
    color: "var(--error-color)",
    padding: "12px 16px",
    borderRadius: "var(--radius-md)",
    marginBottom: 24,
    border: "1px solid rgba(239, 68, 68, 0.2)"
  }
};

export default Signup;
