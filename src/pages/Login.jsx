import React, { useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { FaEnvelope, FaLock } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { authAPI } from "../services/api";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [backendOtpPending, setBackendOtpPending] = useState(false);
  const [inputCode, setInputCode] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleEmailLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const data = await authAPI.login(email, password);
      if (data.accessToken) {
        localStorage.setItem("userToken", data.accessToken);
        localStorage.setItem("refreshToken", data.refreshToken || "");
        localStorage.setItem("userId", data.userId || "");
        if (data.username) {
          localStorage.setItem("userName", data.username);
        }
        localStorage.setItem("userEmail", email);
        navigate("/dashboard");
      } else {
        setError("Login failed. Please try again.");
      }
    } catch (err) {
      if (err.data?.redirect) {
        setBackendOtpPending(true);
        setOtpSent(true);
      }
      setError(err.message || "Failed to sign in");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setError("Google login requires backend configuration. Please use email/password login.");
  };

  // Demo OTP send - for production use backend/email provider
  const sendCodeToEmail = async () => {
    setError("");
    if (!email) {
      setError("Enter email first");
      return;
    }
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    // Store OTP in sessionStorage for this demo (expires on browser close)
    sessionStorage.setItem(`loginOtp:${email}`, code);
    setOtpSent(true);

    // Try to copy to clipboard so developer/tester can paste (demo only)
    try {
      await navigator.clipboard.writeText(code);
      alert(
        "Verification code copied to clipboard (demo). In production send email."
      );
    } catch {
      // fallback: show code in alert for demo
      alert("Demo code: " + code);
    }
  };

  const verifyCodeAndLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (backendOtpPending) {
      setLoading(true);
      try {
        const data = await authAPI.verifyOtp(email, inputCode.trim());
        if (data.accessToken) {
          localStorage.setItem("userToken", data.accessToken);
          localStorage.setItem("refreshToken", data.refreshToken || "");
          localStorage.setItem("userId", data.userId || "");
          if (data.username) {
            localStorage.setItem("userName", data.username);
          }
          localStorage.setItem("userEmail", email);
          navigate("/dashboard");
        }
      } catch (err) {
        setError(err.message || "Invalid OTP code");
      } finally {
        setLoading(false);
      }
      return;
    }

    const stored = sessionStorage.getItem(`loginOtp:${email}`);
    if (!stored) {
      setError("No code found. Please send code again.");
      return;
    }
    if (inputCode.trim() !== stored) {
      setError("Invalid code");
      return;
    }
    // demo successful login: set demo token and redirect
    localStorage.setItem("userToken", "demo-otp-token");
    localStorage.setItem("userEmail", email);
    sessionStorage.removeItem(`loginOtp:${email}`);
    navigate("/dashboard");
  };

  return (
    <div style={styles.container}>
      <div style={styles.leftPanel}>
        <h1 style={styles.logoText}>Learnify.</h1>
        <p style={styles.tagline}>Unlock your language potential today</p>
      </div>

      <div style={styles.rightPanel}>
        <div style={styles.formContainer}>
          <h2 style={styles.title}>Welcome Back!</h2>

          {error && <div style={styles.error}>{error}</div>}

          {!otpSent ? (
            <form onSubmit={handleEmailLogin}>
              <div style={styles.inputGroup}>
                <label style={styles.label}>
                  <FaEnvelope style={styles.icon} /> Email
                </label>
                <div style={{ display: "flex", gap: 8 }}>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={styles.input}
                    required
                    disabled={loading}
                  />
                  <button
                    type="button"
                    onClick={sendCodeToEmail}
                    style={styles.codeButton}
                    disabled={loading}
                  >
                    Send Code
                  </button>
                </div>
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
                />
              </div>

              <button
                type="submit"
                style={styles.loginButton}
                disabled={loading}
              >
                {loading ? "Logging in..." : "Log In"}
              </button>
            </form>
          ) : (
            <form onSubmit={verifyCodeAndLogin}>
              <div style={styles.inputGroup}>
                <label style={styles.label}>
                  Enter 6-digit code sent to {email}
                </label>
                <input
                  value={inputCode}
                  onChange={(e) => setInputCode(e.target.value)}
                  style={styles.input}
                  required
                  maxLength={6}
                />
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <button type="submit" style={styles.loginButton}>
                  Verify & Continue
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setOtpSent(false);
                    setBackendOtpPending(false);
                    setInputCode("");
                    setError("");
                  }}
                  style={styles.secondaryButton}
                >
                  Back
                </button>
              </div>
            </form>
          )}

          <div style={styles.divider}>
            <div style={styles.line}></div>
            <span style={styles.dividerText}>or</span>
            <div style={styles.line}></div>
          </div>

          <button
            onClick={handleGoogleLogin}
            style={styles.googleSignIn}
            disabled={loading}
          >
            <FcGoogle size={24} />
            <span style={{ marginLeft: 8 }}>Continue with Google</span>
          </button>

          <p style={styles.signupText}>
            Don't have an account?{" "}
            <Link to="/signup" style={styles.signupLink}>
              Create one
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

// Minimal styles so login/signup pages render properly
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
  loginButton: {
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
  googleSignIn: {
    width: "100%",
    padding: "14px",
    borderRadius: "var(--radius-md)",
    background: "var(--bg-tertiary)",
    color: "var(--text-primary)",
    border: "1px solid var(--border-color)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    marginTop: 20,
    fontSize: "1rem",
    fontWeight: "500",
    cursor: "pointer",
    transition: "all var(--transition-fast)",
  },
  divider: {
    display: "flex",
    alignItems: "center",
    gap: 16,
    marginTop: 24,
    marginBottom: 8,
  },
  line: { flex: 1, height: 1, background: "var(--border-color)" },
  dividerText: { color: "var(--text-secondary)", fontSize: "0.9rem" },
  signupText: { marginTop: 32, color: "var(--text-secondary)", textAlign: "center" },
  signupLink: { color: "var(--accent-primary)", fontWeight: "500", marginLeft: 4 },
  error: {
    backgroundColor: "rgba(239, 68, 68, 0.1)",
    color: "var(--error-color)",
    padding: "12px 16px",
    borderRadius: "var(--radius-md)",
    marginBottom: 24,
    border: "1px solid rgba(239, 68, 68, 0.2)"
  },
  codeButton: {
    padding: "0 20px",
    borderRadius: "var(--radius-md)",
    background: "var(--bg-tertiary)",
    color: "var(--text-primary)",
    border: "1px solid var(--border-color)",
    cursor: "pointer",
    fontWeight: "500",
    whiteSpace: "nowrap"
  },
  secondaryButton: {
    padding: "14px 24px",
    borderRadius: "var(--radius-md)",
    background: "transparent",
    color: "var(--text-secondary)",
    border: "1px solid var(--border-color)",
    cursor: "pointer",
    fontWeight: "500"
  },
};

export default Login;
