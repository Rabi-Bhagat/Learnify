import React, { useState } from "react";
import { FaUser, FaEnvelope, FaLock } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { authAPI } from "../services/api";

const Signup = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otpStep, setOtpStep] = useState(false);
  const [otp, setOtp] = useState("");
  const [info, setInfo] = useState("");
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
    setInfo("");

    try {
      const data = await authAPI.signup(username, email, password);

      if (data.message && data.message.toLowerCase().includes("otp")) {
        setOtpStep(true);
        setInfo("OTP sent to your email. Please enter the 6-digit code below.");
      } else if (data.accessToken || data.access_token) {
        localStorage.setItem("userToken", data.accessToken || data.access_token);
        localStorage.setItem("refreshToken", data.refreshToken || data.referesh_token || "");
        localStorage.setItem("userId", data.userId || "");
        localStorage.setItem("userName", username);
        localStorage.setItem("userEmail", email);
        navigate("/dashboard");
      }
    } catch (err) {
      if (err.message.toLowerCase().includes("already exists")) {
        setError("This email address is already in use.");
      } else if (err.message.toLowerCase().includes("valid email")) {
        setError("Please enter a valid email address.");
      } else {
        setError(err.message || "Failed to create an account. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    setInfo("");

    try {
      const data = await authAPI.verifyOtp(email, otp.trim());
      if (data.accessToken) {
        localStorage.setItem("userToken", data.accessToken);
        localStorage.setItem("refreshToken", data.refreshToken || "");
        localStorage.setItem("userId", data.userId || "");
        localStorage.setItem("userName", data.username || username);
        localStorage.setItem("userEmail", email);
        navigate("/dashboard");
      } else {
        navigate("/login");
      }
    } catch (err) {
      setError(err.message || "OTP verification failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    setLoading(true);
    setError("");
    setInfo("");
    try {
      await authAPI.resendOtp(email);
      setInfo("A new OTP has been sent to your email.");
    } catch (err) {
      setError(err.message || "Could not resend OTP.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.leftPanel}>
        <h1 style={styles.logoText}>Learnify.</h1>
        <p style={styles.tagline}>Unlock your language potential today</p>
      </div>

      <div style={styles.rightPanel}>
        <div style={styles.formContainer}>
          <h2 style={styles.title}>
            {otpStep ? "Verify Your Email" : "Create Your Account"}
          </h2>

          {error && <div style={styles.error}>{error}</div>}
          {info && <div style={styles.info}>{info}</div>}

          {!otpStep ? (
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
                  minLength={5}
                />
              </div>

              <button
                type="submit"
                style={styles.signupButton}
                disabled={loading}
              >
                {loading ? "Creating Account..." : "Sign Up"}
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp}>
              <div style={styles.inputGroup}>
                <label style={styles.label}>
                  Enter 6-digit OTP sent to {email}
                </label>
                <input
                  type="text"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  style={styles.input}
                  required
                  maxLength={6}
                  disabled={loading}
                  placeholder="6-digit OTP"
                />
              </div>
              <button
                type="submit"
                style={styles.signupButton}
                disabled={loading}
              >
                {loading ? "Verifying..." : "Verify & Continue"}
              </button>
              <button
                type="button"
                onClick={handleResendOtp}
                style={styles.secondaryButton}
                disabled={loading}
              >
                Resend OTP
              </button>
            </form>
          )}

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

const styles = {
  container: {
    display: "flex",
    minHeight: "100vh",
    background: "var(--bg-secondary)",
    fontFamily: "Inter, sans-serif",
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
    marginBottom: "1rem",
  },
  tagline: {
    color: "var(--text-secondary)",
    fontSize: "1.2rem",
    fontWeight: "400",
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
    letterSpacing: "-0.5px",
  },
  inputGroup: { marginBottom: 20 },
  label: {
    display: "block",
    marginBottom: 8,
    color: "var(--text-secondary)",
    fontSize: "0.95rem",
    fontWeight: "500",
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
  secondaryButton: {
    width: "100%",
    padding: "12px",
    borderRadius: "var(--radius-md)",
    background: "transparent",
    color: "var(--text-secondary)",
    border: "1px solid var(--border-color)",
    cursor: "pointer",
    marginTop: 12,
    fontSize: "0.95rem",
    fontWeight: "500",
  },
  signupText: { marginTop: 32, color: "var(--text-secondary)", textAlign: "center" },
  signupLink: { color: "var(--accent-primary)", fontWeight: "500", marginLeft: 4 },
  error: {
    backgroundColor: "rgba(239, 68, 68, 0.1)",
    color: "var(--error-color)",
    padding: "12px 16px",
    borderRadius: "var(--radius-md)",
    marginBottom: 24,
    border: "1px solid rgba(239, 68, 68, 0.2)",
  },
  info: {
    backgroundColor: "rgba(16, 185, 129, 0.1)",
    color: "var(--success-color)",
    padding: "12px 16px",
    borderRadius: "var(--radius-md)",
    marginBottom: 24,
    border: "1px solid rgba(16, 185, 129, 0.2)",
  },
};

export default Signup;
