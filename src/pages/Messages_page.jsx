import React, { useState, useEffect, useRef } from "react";
import DashboardHeader from "../components/Dashboard_header";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";
// Import icons from Font Awesome

import a from "../assets/a.jpg";
import b from "../assets/b.jpg";
import c from "../assets/c.jpg";

import { FaPlus } from "react-icons/fa";

// --- Mock Data ---
const initialConversations = {
  1: {
    id: "1",
    name: "Sujan Subedei",
    lastMessage: "Hi...",
    avatar: a,
  },
  2: {
    id: "2",
    name: "Rabi Bhagat",
    lastMessage: "K gardai xau sathi..",
    avatar: b,
  },
  3: {
    id: "3",
    name: "Aryan Jha",
    lastMessage: "Hello..",
    avatar: c,
  },
};

const initialMessages = {
  1: [{ id: "a", text: "Hi...", user: "self" }],
  2: [{ id: "b", text: "K gardai xau sathi..", user: "other" }],
  3: [
    { id: "c", text: "Hello..", user: "other" },
    { id: "d", text: "Hello!!", user: "other" },
  ],
};

// --- Reusable Layout Components ---

// --- Messages Page Specific Components ---
const ConversationList = ({ conversations, activeConvId, setActiveConvId }) => (
  <div style={styles.conversationList}>
    {Object.values(conversations).map((conv) => (
      <div
        key={conv.id}
        style={
          conv.id === activeConvId ? styles.activeConvItem : styles.convItem
        }
        onClick={() => setActiveConvId(conv.id)}
      >
        <img src={conv.avatar} alt={conv.name} style={styles.convAvatar} />
        <div>
          <h4 style={styles.convName}>{conv.name}</h4>
          <p style={styles.convLastMessage}>{conv.lastMessage}</p>
        </div>
      </div>
    ))}
  </div>
);

const ChatWindow = ({ messages, setMessages, activeConvId, onUpdateLastMessage }) => {
  const [newMessage, setNewMessage] = useState("");
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, activeConvId]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const text = newMessage.trim();
    const newMsg = {
      id: Date.now().toString(),
      text,
      user: "self",
    };

    const updatedMessages = [...(messages[activeConvId] || []), newMsg];
    setMessages({ ...messages, [activeConvId]: updatedMessages });
    onUpdateLastMessage(activeConvId, text);
    setNewMessage("");
  };

  const activeMessages = messages[activeConvId] || [];

  return (
    <div style={styles.chatWindow}>
      <div style={styles.chatArea}>
        {activeMessages.map((msg) => (
          <div
            key={msg.id}
            style={
              msg.user === "self" ? styles.messageSelf : styles.messageOther
            }
          >
            <div style={styles.messageBubble}>{msg.text}</div>
          </div>
        ))}
        <div ref={chatEndRef} />
      </div>
      <form onSubmit={handleSendMessage} style={styles.inputArea}>
        <button type="button" style={styles.plusButton}>
          <FaPlus />
        </button>
        <input
          type="text"
          placeholder="Text here..."
          style={styles.textInput}
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
        />
        <button type="submit" style={styles.sendButton}>
          Send
        </button>
      </form>
    </div>
  );
};

// --- Main Page Component ---
const MessagesPage = () => {
  const [conversations, setConversations] = useState(initialConversations);
  const [messages, setMessages] = useState(initialMessages);
  const [activeConvId, setActiveConvId] = useState("1"); // Set 'Sujan Subedei' as active initially

  const handleUpdateLastMessage = (convId, text) => {
    setConversations((prev) => ({
      ...prev,
      [convId]: {
        ...prev[convId],
        lastMessage: text,
      },
    }));
  };

  return (
    <div style={styles.pageContainer}>
      <Sidebar />
      <div style={styles.mainWrapper}>
        <DashboardHeader />
        <main style={styles.mainContent}>
          <ConversationList
            conversations={conversations}
            activeConvId={activeConvId}
            setActiveConvId={setActiveConvId}
          />
          <ChatWindow
            messages={messages}
            setMessages={setMessages}
            activeConvId={activeConvId}
            onUpdateLastMessage={handleUpdateLastMessage}
          />
        </main>
        <Footer />
      </div>
    </div>
  );
};

// --- Styles ---
const styles = {
  pageContainer: {
    display: "flex",
    minHeight: "100vh",
    background: "var(--bg-primary)",
    color: "var(--text-primary)",
    fontFamily: "Inter, sans-serif",
  },
  sidebar: {
    width: "250px",
    backgroundColor: "#27293d", // Leaving this intact for backward compatibility if replacing Sidebar component
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    borderRight: "1px solid #333",
  },
  navItem: {
    display: "flex",
    alignItems: "center",
    padding: "15px",
    cursor: "pointer",
    borderRadius: "8px",
    color: "#a9a9b2",
  },
  navText: { marginLeft: "15px" },
  logoutButton: {
    backgroundColor: "#444",
    border: "1px solid #555",
    color: "#ff4a55",
    padding: "10px",
    borderRadius: "8px",
    cursor: "pointer",
  },
  mainWrapper: { flex: 1, display: "flex", flexDirection: "column" },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 30px",
    backgroundColor: "#27293d",
    borderBottom: "1px solid #333",
  },
  searchInput: {
    border: "1px solid #4a4a6a",
    backgroundColor: "transparent",
    color: "#fff",
    padding: "10px 15px",
    borderRadius: "8px",
    width: "300px",
  },
  settingsButton: {
    background: "none",
    border: "1px solid #4a4a6a",
    color: "#fff",
    padding: "10px 15px",
    borderRadius: "8px",
    cursor: "pointer",
    margin: "0 20px",
  },
  avatar: {
    width: "40px",
    height: "40px",
    borderRadius: "50%",
    backgroundColor: "#4a4a6a",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontWeight: "bold",
  },
  mainContent: { 
    flex: 1, 
    display: "flex", 
    padding: "32px", 
    gap: "24px",
    overflow: "hidden" // Prevent chat from scrolling the whole page
  },
  conversationList: {
    flex: 1,
    background: "var(--bg-secondary)",
    borderRadius: "var(--radius-lg)",
    padding: "16px",
    overflowY: "auto",
    border: "1px solid var(--border-color)",
    maxWidth: "350px",
  },
  convItem: {
    display: "flex",
    alignItems: "center",
    padding: "12px",
    borderRadius: "var(--radius-md)",
    cursor: "pointer",
    marginBottom: "8px",
    transition: "background var(--transition-fast)",
  },
  activeConvItem: {
    display: "flex",
    alignItems: "center",
    padding: "12px",
    borderRadius: "var(--radius-md)",
    cursor: "pointer",
    marginBottom: "8px",
    background: "rgba(56, 189, 248, 0.1)",
    border: "1px solid rgba(56, 189, 248, 0.2)"
  },
  convAvatar: {
    width: "48px",
    height: "48px",
    borderRadius: "50%",
    marginRight: "16px",
    objectFit: "cover",
    border: "1px solid var(--border-color)"
  },
  convName: { margin: "0 0 4px 0", fontSize: "1.05rem", fontWeight: "600", color: "var(--text-primary)" },
  convLastMessage: { margin: 0, fontSize: "0.85rem", color: "var(--text-secondary)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" },
  chatWindow: {
    flex: 3,
    background: "rgba(30, 41, 59, 0.4)",
    backdropFilter: "blur(12px)",
    WebkitBackdropFilter: "blur(12px)",
    borderRadius: "var(--radius-lg)",
    display: "flex",
    flexDirection: "column",
    border: "1px solid var(--border-color)",
    boxShadow: "0 10px 30px rgba(0, 0, 0, 0.3)",
  },
  chatArea: {
    flex: 1,
    padding: "24px",
    overflowY: "auto",
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },
  messageSelf: { 
    alignSelf: "flex-end", 
    display: "flex", 
    alignItems: "center",
    marginLeft: "20%" // Allow long messages to wrap
  },
  messageOther: {
    alignSelf: "flex-start",
    display: "flex",
    alignItems: "center",
    marginRight: "20%" // Allow long messages to wrap
  },
  messageBubble: {
    background: "linear-gradient(135deg, var(--accent-primary) 0%, var(--accent-secondary) 100%)",
    color: "white",
    padding: "12px 18px",
    borderRadius: "18px",
    borderBottomRightRadius: "4px",
    fontSize: "0.95rem",
    boxShadow: "0 4px 12px rgba(56, 189, 248, 0.2)",
    lineHeight: "1.4"
  },
  inputArea: {
    display: "flex",
    alignItems: "center",
    padding: "16px 24px",
    borderTop: "1px solid var(--border-color)",
    background: "rgba(0, 0, 0, 0.2)",
    borderBottomLeftRadius: "var(--radius-lg)",
    borderBottomRightRadius: "var(--radius-lg)",
  },
  plusButton: {
    background: "rgba(255, 255, 255, 0.05)",
    border: "1px solid rgba(255, 255, 255, 0.1)",
    color: "var(--text-primary)",
    fontSize: "1.2rem",
    cursor: "pointer",
    marginRight: "16px",
    width: "40px",
    height: "40px",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    transition: "background var(--transition-fast)"
  },
  textInput: {
    flex: 1,
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    border: "1px solid var(--border-color)",
    color: "var(--text-primary)",
    padding: "12px 20px",
    borderRadius: "24px",
    outline: "none",
    fontSize: "0.95rem",
    transition: "border var(--transition-fast)",
  },
  sendButton: {
    background: "transparent",
    border: "none",
    color: "var(--accent-primary)",
    cursor: "pointer",
    fontWeight: "600",
    fontSize: "1.05rem",
    marginLeft: "16px",
    transition: "color var(--transition-fast)",
  },
  footer: {
    padding: "20px 30px",
    backgroundColor: "#27293d",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    borderTop: "1px solid #333",
  },
  footerLink: { color: "#999", textDecoration: "none", margin: "0 10px" },
};

export default MessagesPage;
