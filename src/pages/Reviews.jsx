import React, { useState } from "react"; // 1. Import useState to manage the form
// Import icons from Font Awesome
import DashboardHeader from "../components/Dashboard_header";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";
import {
  FaTachometerAlt,
  FaBook,
  FaChalkboardTeacher,
  FaEnvelope,
  FaStar,
  FaSignOutAlt,
  FaFacebook,
  FaLinkedin,
  FaTwitter,
  FaStarHalfAlt,
  FaRegStar,
} from "react-icons/fa";

// --- Mock Data (now using useState to be updatable) ---
const initialReviewData = {
  overallRating: 4.7,
  totalReviews: 105,
  reviews: [
    {
      id: 1,
      name: "Aryan Jha",
      rating: 5,
      text: "An amazing knowledge in Ai/Ml as well as English!",
    },
    {
      id: 2,
      name: "Hirdent Rajbanshi",
      rating: 4,
      text: "he is the super teacher.",
    },
  ],
};

// --- Page-Specific Components ---
const StarRating = ({ rating }) => {
  const fullStars = Math.floor(rating);
  const hasHalf = rating % 1 >= 0.5;
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    if (i <= fullStars) {
      stars.push(<FaStar key={i} color="#ffc107" />);
    } else if (i === fullStars + 1 && hasHalf) {
      stars.push(<FaStarHalfAlt key={i} color="#ffc107" />);
    } else {
      stars.push(<FaRegStar key={i} color="#ffc107" />);
    }
  }
  return <div style={{ display: "flex", gap: "2px" }}>{stars}</div>;
};

const RatingBar = ({ label, percentage, score }) => (
  <div style={styles.ratingBarContainer}>
    <span style={styles.ratingBarLabel}>{label}</span>
    <div style={styles.progressBar}>
      <div
        style={{ ...styles.progress, width: `${percentage || score * 20}%` }}
      ></div>
    </div>
    <span style={styles.ratingBarValue}>{score || `${percentage}%`}</span>
  </div>
);

// --- 2. Pass reviewData and the function to update it into the component ---
const ReviewsContent = ({ reviewData, setReviewData }) => {
  // 3. Create state for the new review input
  const [newReviewName, setNewReviewName] = useState("");
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [newReviewText, setNewReviewText] = useState("");

  // 4. Handle form submission
  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!newReviewName.trim() || !newReviewText.trim()) return; // Don't submit empty reviews

    const newReview = {
      id: Date.now(), // Unique ID
      name: newReviewName,
      rating: newReviewRating,
      text: newReviewText,
    };

    // Update the reviews list and total
    setReviewData((prev) => ({
      ...prev,
      totalReviews: prev.totalReviews + 1,
      reviews: [newReview, ...prev.reviews], // Add the new review to the top of the list
    }));

    // Clear the input fields
    setNewReviewName("");
    setNewReviewRating(5);
    setNewReviewText("");
  };

  return (
    <main style={styles.mainContent}>
      <div style={styles.card}>
        <h3 style={styles.cardTitle}>Overall Rating</h3>
        <div style={styles.overallRating}>
          <span style={styles.ratingValue}>{reviewData.overallRating}</span>
          <div>
            <span style={styles.ratingText}>Excellent</span>
            <StarRating rating={reviewData.overallRating} />
          </div>
        </div>
        <div style={styles.breakdownContainer}>
          {/* Left Column */}
          <div>
            <RatingBar label="Excellent" percentage={89} />
            <RatingBar label="Very good" percentage={15} />
            <RatingBar label="" percentage={2} />
            <hr style={styles.divider} />
            <RatingBar label="Teaching Style" score={4.5} />
            <RatingBar label="Teaching Style" score={4.6} />
          </div>
          {/* Right Column */}
          <div>
            <RatingBar label="Very good" percentage={89} />
            <RatingBar label="Average" percentage={15} />
            <hr style={styles.divider} />
            <RatingBar label="Teaching Style" score={4.7} />
            <RatingBar label="Teaching Style" score={4.5} />
          </div>
        </div>
      </div>
      {/* --- ADDED REVIEW INPUT FIELD --- */}
      <div style={styles.card}>
        <h3 style={styles.cardTitle}>Leave a Review</h3>
        <form onSubmit={handleReviewSubmit}>
          <div style={styles.formGroup}>
            <label style={styles.label}>Name</label>
            <input
              type="text"
              placeholder="Your Name"
              value={newReviewName}
              onChange={(e) => setNewReviewName(e.target.value)}
              style={styles.input}
              required
            />
          </div>
          <div style={styles.formGroup}>
            <label style={styles.label}>Rating (1-5)</label>
            <input
              type="number"
              min="1"
              max="5"
              step="0.5"
              value={newReviewRating}
              onChange={(e) => setNewReviewRating(Number(e.target.value))}
              style={styles.input}
              required
            />
          </div>
          <div style={styles.formGroup}>
            <label style={styles.label}>Review</label>
            <textarea
              style={styles.reviewTextarea}
              placeholder="Write your review here..."
              value={newReviewText}
              onChange={(e) => setNewReviewText(e.target.value)}
              required
            ></textarea>
          </div>
          <button type="submit" style={styles.submitButton}>
            Submit Review
          </button>
        </form>
      </div>
      {/* --- ADDED REVIEWS DISPLAY --- */}
      <div style={styles.card}>
        <h3 style={styles.cardTitle}>
          Customer Reviews ({reviewData.totalReviews})
        </h3>
        {reviewData.reviews.map((review) => (
          <div key={review.id} style={styles.reviewItem}>
            <div style={styles.reviewHeader}>
              <span style={styles.reviewName}>{review.name}</span>
              <StarRating rating={review.rating} />
            </div>
            <p style={styles.reviewText}>{review.text}</p>
          </div>
        ))}
      </div>
    </main>
  );
};

// --- Main Page Component ---
const ReviewsPage = () => {
  // 5. Use useState to manage the review data so it can be updated
  const [reviewData, setReviewData] = useState(initialReviewData);

  return (
    <div style={styles.pageContainer}>
      <Sidebar />
      <div style={styles.mainWrapper}>
        <DashboardHeader />
        {/* 6. Pass the data and the setter function down to the content component */}
        <ReviewsContent reviewData={reviewData} setReviewData={setReviewData} />
        <Footer />
      </div>
    </div>
  );
};

const styles = {
  pageContainer: {
    display: "flex",
    minHeight: "100vh",
    background: "var(--bg-primary)",
    color: "var(--text-primary)",
    fontFamily: "Inter, sans-serif",
  },
  mainWrapper: { flex: 1, display: "flex", flexDirection: "column" },
  mainContent: {
    flex: 1,
    padding: "40px",
    display: "flex",
    flexDirection: "column",
    gap: "32px",
    overflowY: "auto",
  },
  card: {
    background: "rgba(30, 41, 59, 0.4)",
    backdropFilter: "blur(12px)",
    WebkitBackdropFilter: "blur(12px)",
    borderRadius: "var(--radius-lg)",
    border: "1px solid var(--border-color)",
    padding: "32px",
    boxShadow: "0 10px 30px rgba(0, 0, 0, 0.3)",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
  },
  cardTitle: {
    margin: "0 0 24px 0",
    borderBottom: "1px solid var(--border-color)",
    paddingBottom: "16px",
    fontSize: "1.4rem",
    fontWeight: "600",
    color: "var(--text-primary)",
  },
  overallRating: {
    display: "flex",
    alignItems: "center",
    gap: "24px",
    marginBottom: "32px",
  },
  ratingValue: { 
    fontSize: "4.5rem", 
    fontWeight: "700",
    color: "var(--text-primary)",
    lineHeight: "1",
    textShadow: "0 2px 10px rgba(255, 193, 7, 0.2)"
  },
  ratingText: { 
    fontSize: "1.2rem", 
    color: "var(--text-secondary)",
    display: "block",
    marginBottom: "8px"
  },
  breakdownContainer: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "48px",
    "@media (max-width: 768px)": {
      gridTemplateColumns: "1fr",
      gap: "24px"
    }
  },
  ratingBarContainer: {
    display: "flex",
    alignItems: "center",
    gap: "16px",
    marginBottom: "12px",
    fontSize: "0.95rem",
  },
  ratingBarLabel: { width: "100px", color: "var(--text-secondary)" },
  progressBar: {
    flex: 1,
    height: "10px",
    background: "rgba(255, 255, 255, 0.05)",
    borderRadius: "6px",
    overflow: "hidden",
    border: "1px solid rgba(255, 255, 255, 0.05)"
  },
  progress: { 
    height: "100%", 
    background: "linear-gradient(90deg, var(--accent-primary) 0%, var(--accent-secondary) 100%)", 
    borderRadius: "6px",
    boxShadow: "0 0 10px rgba(56, 189, 248, 0.3)"
  },
  ratingBarValue: { width: "40px", color: "var(--text-primary)", fontWeight: "500", textAlign: "right" },
  divider: { border: "none", borderTop: "1px solid var(--border-color)", margin: "24px 0" },
  reviewItem: { 
    borderBottom: "1px solid var(--border-color)", 
    padding: "24px 0",
    "&:last-child": {
      borderBottom: "none",
      paddingBottom: 0
    }
  },
  reviewHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "12px",
  },
  reviewName: { fontWeight: "600", color: "var(--text-primary)", fontSize: "1.1rem" },
  reviewText: { color: "var(--text-secondary)", margin: 0, lineHeight: 1.7, fontSize: "1.05rem" },
  formGroup: {
    marginBottom: "24px",
  },
  label: {
    display: "block",
    marginBottom: "8px",
    color: "var(--text-secondary)",
    fontSize: "0.95rem",
    fontWeight: "500",
  },
  input: {
    width: "100%",
    height: "48px",
    background: "rgba(255, 255, 255, 0.05)",
    border: "1px solid var(--border-color)",
    borderRadius: "var(--radius-md)",
    padding: "0 16px",
    color: "var(--text-primary)",
    fontSize: "1rem",
    outline: "none",
    transition: "border var(--transition-fast), background var(--transition-fast)",
  },
  reviewTextarea: {
    width: "100%",
    minHeight: "120px",
    background: "rgba(255, 255, 255, 0.05)",
    border: "1px solid var(--border-color)",
    borderRadius: "var(--radius-md)",
    padding: "16px",
    color: "var(--text-primary)",
    fontSize: "1rem",
    resize: "vertical",
    outline: "none",
    transition: "border var(--transition-fast), background var(--transition-fast)",
  },
  submitButton: {
    background: "linear-gradient(to right, var(--accent-primary), var(--accent-secondary))",
    color: "white",
    border: "none",
    padding: "14px 28px",
    borderRadius: "var(--radius-md)",
    cursor: "pointer",
    fontSize: "1.05rem",
    fontWeight: "600",
    boxShadow: "0 4px 14px 0 rgba(56, 189, 248, 0.39)",
    transition: "transform 0.2s ease, box-shadow 0.2s ease",
  },
};

export default ReviewsPage;
