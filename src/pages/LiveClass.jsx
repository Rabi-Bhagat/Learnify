import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import mainUserImage from "../assets/e.jpg";
import user2Image from "../assets/a.jpg";
import user3Image from "../assets/b.jpg";
import user4Image from "../assets/c.jpg";
import user5Image from "../assets/g.jpg";

// Importing icons from Font Awesome
import {
  FaMicrophoneSlash,
  FaVideoSlash,
  FaDesktop,
  FaHandPaper,
  FaPhoneSlash,
  FaPlus,
  FaMicrophone,
  FaVideo,
} from "react-icons/fa";

// Create a list of your other participants
const otherParticipants = [
  { id: 2, image: user2Image },
  { id: 3, image: user3Image },
  { id: 4, image: user4Image },
  { id: 5, image: user5Image },
];

// --- Reusable Components ---

// Header Component
const Header = ({ inCall, onJoin }) => (
  <header style={styles.header}>
    <nav style={styles.nav}>
      <Link to="/dashboard" style={styles.navLink}>
        Home
      </Link>
      <Link to="/contact" style={styles.navLink}>
        Contact
      </Link>
      <Link to="/about" style={styles.navLink}>
        About
      </Link>
    </nav>
    <button style={styles.joinButton} onClick={onJoin}>
      {inCall ? "In Class" : "Join"}
    </button>
  </header>
);

// Video Participant Tile
const VideoParticipant = ({ isMain = false, imageSrc }) => (
  <div style={isMain ? styles.mainVideo : styles.thumbnailVideo}>
    <img
      // This will now use the specific image source passed to it
      src={imageSrc}
      style={{
        width: "100%",
        height: "100%",
        objectFit: "cover",
        borderRadius: "8px",
      }}
      alt="participant"
    />
  </div>
);

// Add Toast component for notifications
const Toast = ({ message, onClose }) => (
  <div
    style={{
      position: "fixed",
      bottom: "20px",
      right: "20px",
      backgroundColor: "#333",
      color: "#fff",
      padding: "12px 24px",
      borderRadius: "4px",
      animation: "fadeIn 0.3s",
      zIndex: 1000,
    }}
  >
    {message}
    <button
      onClick={onClose}
      style={{
        marginLeft: "10px",
        background: "none",
        border: "none",
        color: "#fff",
        cursor: "pointer",
      }}
    >
      ×
    </button>
  </div>
);

// Update ControlBar component
const ControlBar = ({
  muted,
  cameraOff,
  screenSharing,
  handRaised,
  onToggleMute,
  onToggleCamera,
  onToggleScreenShare,
  onToggleHand,
  onEndCall,
}) => (
  <div style={styles.controlBar}>
    <button
      onClick={onToggleMute}
      style={{
        ...styles.controlButton,
        backgroundColor: muted ? "#444" : "transparent",
      }}
    >
      {muted ? <FaMicrophone /> : <FaMicrophoneSlash />}
      {muted ? "Unmute" : "Mute"}
    </button>

    <button
      onClick={onToggleCamera}
      style={{
        ...styles.controlButton,
        backgroundColor: cameraOff ? "#444" : "transparent",
      }}
    >
      {cameraOff ? <FaVideo /> : <FaVideoSlash />}
      {cameraOff ? "Start Video" : "Stop Video"}
    </button>

    <button
      onClick={onToggleScreenShare}
      style={{
        ...styles.controlButton,
        backgroundColor: screenSharing ? "#444" : "transparent",
      }}
    >
      <FaDesktop />
      {screenSharing ? "Stop Share" : "Share Screen"}
    </button>

    <button
      onClick={onToggleHand}
      style={{
        ...styles.controlButton,
        backgroundColor: handRaised ? "#444" : "transparent",
      }}
    >
      <FaHandPaper />
      {handRaised ? "Lower Hand" : "Raise Hand"}
    </button>

    <button
      onClick={onEndCall}
      style={{ ...styles.controlButton, ...styles.endCallButton }}
    >
      <FaPhoneSlash /> End Call
    </button>
  </div>
);

// Chat Panel
const ChatPanel = ({ onAttachmentClick }) => {
  const [messages, setMessages] = useState([
    { id: 1, text: "hi!!", user: "self" },
  ]);
  const [newMessage, setNewMessage] = useState("");

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (newMessage.trim() === "") return;

    const newMsgObject = {
      id: Date.now(),
      text: newMessage,
      user: "self",
    };

    setMessages((prev) => [...prev, newMsgObject]);
    setNewMessage("");
  };

  return (
    <div style={styles.chatPanel}>
      <h3 style={styles.chatHeader}>Chat</h3>
      <div style={styles.chatMessages}>
        {messages.map((msg) => (
          <div key={msg.id} style={styles.messageWrapper}>
            <span style={styles.messageBubble}>{msg.text}</span>
            <div style={styles.avatar}></div>
          </div>
        ))}
      </div>
      <form onSubmit={handleSendMessage} style={styles.chatInputArea}>
        <button type="button" style={styles.plusButton} onClick={onAttachmentClick}>
          <FaPlus />
        </button>
        <input
          type="text"
          style={styles.chatInput}
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          placeholder="Type a message..."
        />
        <button type="submit" style={styles.sendButton}>
          Send
        </button>
      </form>
    </div>
  );
};

// --- Main Page Component ---
const LiveClass = () => {
  const [muted, setMuted] = useState(false);
  const [cameraOff, setCameraOff] = useState(false);
  const [screenSharing, setScreenSharing] = useState(false);
  const [handRaised, setHandRaised] = useState(false);
  const [inCall, setInCall] = useState(true);
  const [toast, setToast] = useState(null);
  const videoRef = useRef(null);
  const screenStreamRef = useRef(null);
  const toastTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current);
      }
      if (screenStreamRef.current) {
        screenStreamRef.current.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  // Show notification
  const showToast = (message) => {
    setToast(message);
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = setTimeout(() => setToast(null), 3000);
  };

  // Handle mic toggle
  const handleToggleMute = () => {
    setMuted((prev) => !prev);
    showToast(!muted ? "Microphone muted" : "Microphone unmuted");
  };

  // Handle camera toggle
  const handleToggleCamera = () => {
    setCameraOff((prev) => !prev);
    showToast(!cameraOff ? "Camera turned off" : "Camera turned on");
  };

  // Handle screen sharing
  const handleToggleScreenShare = async () => {
    try {
      if (screenSharing) {
        if (screenStreamRef.current) {
          screenStreamRef.current.getTracks().forEach((track) => track.stop());
        }
        setScreenSharing(false);
        showToast("Screen sharing stopped");
      } else {
        const stream = await navigator.mediaDevices.getDisplayMedia({
          video: true,
        });
        screenStreamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
        setScreenSharing(true);
        showToast("Screen sharing started");

        // Handle when user stops sharing via browser controls
        stream.getVideoTracks()[0].onended = () => {
          setScreenSharing(false);
          showToast("Screen sharing stopped");
        };
      }
    } catch (err) {
      console.error("Screen sharing error:", err);
      showToast("Failed to start screen sharing");
    }
  };

  // Handle hand raise
  const handleToggleHand = () => {
    setHandRaised((prev) => !prev);
    showToast(!handRaised ? "Hand raised" : "Hand lowered");
  };

  // Handle end call
  const handleEndCall = () => {
    if (screenStreamRef.current) {
      screenStreamRef.current.getTracks().forEach((track) => track.stop());
    }
    setInCall(false);
    showToast("Call ended");
  };

  // Handle rejoin
  const handleRejoin = () => {
    setInCall(true);
    showToast("Rejoined the call");
  };

  return (
    <div style={styles.pageContainer}>
      <Header inCall={inCall} onJoin={handleRejoin} />
      <main style={styles.mainContent}>
        <div style={styles.videoPanel}>
          {inCall ? (
            <>
              <div style={styles.mainVideo}>
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    borderRadius: "8px",
                    display: cameraOff ? "none" : "block",
                  }}
                />
                {cameraOff && (
                  <div style={styles.cameraOffPlaceholder}>
                    <img
                      src={mainUserImage}
                      alt="profile"
                      style={{
                        width: "120px",
                        height: "120px",
                        borderRadius: "50%",
                      }}
                    />
                  </div>
                )}
              </div>
              <div style={styles.thumbnailContainer}>
                {otherParticipants.map((p) => (
                  <VideoParticipant key={p.id} imageSrc={p.image} />
                ))}
              </div>
            </>
          ) : (
            <div style={styles.callEndedScreen}>
              <h2>Call Ended</h2>
              <button onClick={handleRejoin} style={styles.rejoinButton}>
                Rejoin Call
              </button>
            </div>
          )}

          <ControlBar
            muted={muted}
            cameraOff={cameraOff}
            screenSharing={screenSharing}
            handRaised={handRaised}
            onToggleMute={handleToggleMute}
            onToggleCamera={handleToggleCamera}
            onToggleScreenShare={handleToggleScreenShare}
            onToggleHand={handleToggleHand}
            onEndCall={handleEndCall}
          />
        </div>
        <ChatPanel onAttachmentClick={() => showToast("File sharing coming soon")} />
      </main>
      <Footer />
      {toast && <Toast message={toast} onClose={() => setToast(null)} />}
    </div>
  );
};

// Add new styles
const newStyles = {
  cameraOffPlaceholder: {
    width: "100%",
    height: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#333",
    borderRadius: "8px",
  },
  callEndedScreen: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    color: "#fff",
  },
  rejoinButton: {
    backgroundColor: "#007bff",
    color: "#fff",
    border: "none",
    padding: "12px 24px",
    borderRadius: "4px",
    cursor: "pointer",
    marginTop: "20px",
  },
};

// Update existing styles
const styles = {
  pageContainer: {
    display: "flex",
    flexDirection: "column",
    height: "100vh",
    background: "var(--bg-primary)",
    color: "var(--text-primary)",
    fontFamily: "Inter, sans-serif",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "16px 40px",
    background: "rgba(11, 17, 32, 0.8)",
    backdropFilter: "blur(12px)",
    WebkitBackdropFilter: "blur(12px)",
    borderBottom: "1px solid var(--border-color)",
    zIndex: 10,
  },
  nav: { display: "flex", gap: "24px" },
  navLink: { color: "var(--text-primary)", textDecoration: "none", fontWeight: "500", transition: "color var(--transition-fast)" },
  joinButton: {
    background: "linear-gradient(to right, var(--accent-primary), var(--accent-secondary))",
    color: "#fff",
    border: "none",
    padding: "10px 24px",
    borderRadius: "var(--radius-md)",
    cursor: "pointer",
    fontWeight: "600",
    boxShadow: "0 4px 14px 0 rgba(56, 189, 248, 0.39)",
    transition: "transform 0.2s ease, box-shadow 0.2s ease",
  },
  mainContent: {
    flex: 1,
    display: "flex",
    padding: "24px",
    gap: "24px",
    overflow: "hidden",
  },
  videoPanel: {
    flex: 3,
    display: "flex",
    flexDirection: "column",
    gap: "16px",
    background: "var(--bg-secondary)",
    padding: "16px",
    borderRadius: "var(--radius-lg)",
    border: "1px solid var(--border-color)",
  },
  mainVideo: {
    flex: 1,
    borderRadius: "var(--radius-md)",
    backgroundColor: "#000",
    minHeight: "300px",
    border: "1px solid rgba(255, 255, 255, 0.05)",
    overflow: "hidden"
  },
  thumbnailContainer: {
    display: "flex",
    justifyContent: "center",
    gap: "16px",
    flexWrap: "wrap",
    padding: "8px 0"
  },
  thumbnailVideo: {
    width: "180px",
    height: "100px",
    backgroundColor: "#000",
    borderRadius: "var(--radius-md)",
    border: "2px solid rgba(255, 255, 255, 0.1)",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.5)",
    overflow: "hidden"
  },
  controlBar: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "16px",
    background: "rgba(30, 41, 59, 0.6)",
    backdropFilter: "blur(12px)",
    padding: "16px",
    borderRadius: "var(--radius-md)",
    marginTop: "auto",
    border: "1px solid var(--border-color)",
  },
  controlButton: {
    background: "rgba(255, 255, 255, 0.05)",
    border: "1px solid rgba(255, 255, 255, 0.1)",
    color: "var(--text-primary)",
    cursor: "pointer",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    fontSize: "0.85rem",
    padding: "12px",
    minWidth: "80px",
    borderRadius: "var(--radius-md)",
    transition: "all var(--transition-fast)",
  },
  endCallButton: { 
    background: "rgba(239, 68, 68, 0.1)",
    border: "1px solid rgba(239, 68, 68, 0.3)",
    color: "var(--error-color)" 
  },
  chatPanel: {
    flex: 1,
    background: "rgba(30, 41, 59, 0.4)",
    backdropFilter: "blur(12px)",
    WebkitBackdropFilter: "blur(12px)",
    borderRadius: "var(--radius-lg)",
    border: "1px solid var(--border-color)",
    display: "flex",
    flexDirection: "column",
    color: "var(--text-primary)",
    minWidth: "320px",
  },
  chatHeader: { 
    padding: "20px", 
    borderBottom: "1px solid var(--border-color)", 
    margin: 0,
    fontSize: "1.2rem",
    fontWeight: "600"
  },
  chatMessages: { flex: 1, padding: "20px", overflowY: "auto" },
  messageWrapper: {
    display: "flex",
    justifyContent: "flex-end",
    alignItems: "flex-end",
    marginBottom: "16px",
  },
  messageBubble: {
    background: "linear-gradient(135deg, var(--accent-primary) 0%, var(--accent-secondary) 100%)",
    color: "white",
    padding: "10px 16px",
    borderRadius: "16px",
    borderBottomRightRadius: "4px",
    fontSize: "0.95rem",
    maxWidth: "80%",
    boxShadow: "0 4px 12px rgba(56, 189, 248, 0.2)",
  },
  avatar: {
    width: "32px",
    height: "32px",
    borderRadius: "50%",
    backgroundColor: "var(--bg-tertiary)",
    marginLeft: "12px",
    border: "1px solid var(--border-color)",
  },
  chatInputArea: {
    display: "flex",
    alignItems: "center",
    padding: "16px",
    borderTop: "1px solid var(--border-color)",
    background: "rgba(0,0,0,0.2)",
    borderBottomLeftRadius: "var(--radius-lg)",
    borderBottomRightRadius: "var(--radius-lg)",
  },
  plusButton: {
    background: "rgba(255, 255, 255, 0.05)",
    border: "1px solid rgba(255, 255, 255, 0.1)",
    color: "var(--text-primary)",
    fontSize: "1rem",
    cursor: "pointer",
    width: "36px",
    height: "36px",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginRight: "12px",
    transition: "background var(--transition-fast)",
  },
  chatInput: {
    flex: 1,
    background: "rgba(255, 255, 255, 0.05)",
    border: "1px solid var(--border-color)",
    padding: "12px 16px",
    borderRadius: "20px",
    outline: "none",
    color: "var(--text-primary)",
    fontSize: "0.95rem",
  },
  sendButton: {
    background: "transparent",
    border: "none",
    color: "var(--accent-primary)",
    cursor: "pointer",
    fontWeight: "600",
    marginLeft: "12px",
    fontSize: "1rem",
    transition: "color var(--transition-fast)",
  },
  ...newStyles,
};

export default LiveClass;
