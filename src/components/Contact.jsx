import React, { useState } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div style={styles.pageWrapper}>
      <Navbar />
      <main style={styles.container}>
        <div style={styles.card}>
          <h1 style={styles.title}>Contact Us</h1>
          <p style={styles.subtitle}>
            Have a question or feedback? Fill out the form below to get in touch
            with us.
          </p>
          {submitted && (
            <div style={styles.successBanner}>
              Thank you for your message! We will get back to you soon.
            </div>
          )}
          <form onSubmit={handleSubmit} style={styles.form}>
            <div style={styles.formGroup}>
              <label htmlFor="name" style={styles.label}>
                Full Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                style={styles.input}
                required
              />
            </div>
            <div style={styles.formGroup}>
              <label htmlFor="email" style={styles.label}>
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                style={styles.input}
                required
              />
            </div>
            <div style={styles.formGroup}>
              <label htmlFor="message" style={styles.label}>
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                style={styles.textarea}
                rows="6"
                required
              ></textarea>
            </div>
            <button type="submit" style={styles.button}>
              Send Message
            </button>
          </form>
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
    maxWidth: "800px",
    width: "100%",
    margin: "0 auto",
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
    textAlign: "center",
    marginBottom: "10px",
  },
  subtitle: {
    fontSize: "1.05rem",
    color: "var(--text-secondary)",
    textAlign: "center",
    marginBottom: "32px",
  },
  successBanner: {
    background: "rgba(16, 185, 129, 0.15)",
    border: "1px solid rgba(16, 185, 129, 0.4)",
    color: "var(--success-color)",
    padding: "12px 16px",
    borderRadius: "var(--radius-md)",
    marginBottom: "20px",
    textAlign: "center",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },
  formGroup: {
    display: "flex",
    flexDirection: "column",
  },
  label: {
    marginBottom: "8px",
    fontSize: "0.95rem",
    color: "var(--text-secondary)",
    fontWeight: "600",
  },
  input: {
    padding: "12px 14px",
    fontSize: "1rem",
    border: "1px solid var(--border-color)",
    borderRadius: "var(--radius-md)",
    background: "rgba(15, 23, 42, 0.6)",
    color: "var(--text-primary)",
  },
  textarea: {
    padding: "12px 14px",
    fontSize: "1rem",
    border: "1px solid var(--border-color)",
    borderRadius: "var(--radius-md)",
    background: "rgba(15, 23, 42, 0.6)",
    color: "var(--text-primary)",
    resize: "vertical",
  },
  button: {
    padding: "14px",
    fontSize: "1.05rem",
    background: "linear-gradient(to right, var(--accent-primary), var(--accent-secondary))",
    color: "white",
    border: "none",
    borderRadius: "var(--radius-md)",
    cursor: "pointer",
    fontWeight: "600",
    marginTop: "8px",
  },
};

export default Contact;
