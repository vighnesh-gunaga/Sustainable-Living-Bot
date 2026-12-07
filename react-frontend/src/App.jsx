import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github-dark.css";

import { useEffect, useRef, useState } from "react";
import "./App.css";
import AuthPage from "./AuthPage.jsx";

const createSessionId = () => crypto.randomUUID();

const LeafIcon = ({ size = 18 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
    <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
  </svg>
);

const NavIcon = ({ name }) => {
  const props = {
    width: 17,
    height: 17,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };

  switch (name) {
    case "Chat":
      return (
        <svg {...props}>
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      );
    case "Eco Tips":
      return <LeafIcon size={17} />;
    case "My Impact":
      return (
        <svg {...props}>
          <path d="M3 3v18h18" />
          <path d="m19 9-5 5-4-4-3 3" />
        </svg>
      );
    case "Resources":
      return (
        <svg {...props}>
          <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
        </svg>
      );
    case "Settings":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
        </svg>
      );
    default:
      return null;
  }
};

const TipBadgeIcon = ({ type }) => {
  const props = {
    width: 16,
    height: 16,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };

  switch (type) {
    case "recycle":
      return (
        <svg {...props}>
          <path d="M7 19H4.815a1.83 1.83 0 0 1-1.57-.881 1.785 1.785 0 0 1-.004-1.784L7.196 9.5" />
          <path d="M11 19h8.203a1.83 1.83 0 0 0 1.556-.89 1.784 1.784 0 0 0 0-1.775l-1.226-2.12" />
          <path d="m14 16-3 3 3 3" />
          <path d="M8.293 13.596 7.196 9.5 3.1 10.598" />
          <path d="m9.344 5.811 1.093-1.892A1.83 1.83 0 0 1 11.985 3a1.784 1.784 0 0 1 1.546.888l3.943 6.843" />
          <path d="m13.378 9.633 4.096 1.098 1.097-4.096" />
        </svg>
      );
    case "water":
      return (
        <svg {...props}>
          <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
        </svg>
      );
    case "energy":
      return (
        <svg {...props}>
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
      );
    default:
      return <LeafIcon size={16} />;
  }
};

const navigation = [
  { name: "Chat" },
  { name: "Eco Tips" },
  { name: "My Impact" },
  { name: "Resources" },
  { name: "Settings" },
];

const quickTips = [
  {
    icon: "recycle",
    title: "Recycle Right",
    subtitle: "How to sort household waste correctly",
    prompt: "How can I recycle household waste correctly?",
  },
  {
    icon: "water",
    title: "Save Water",
    subtitle: "Practical ways to cut water use at home",
    prompt: "Give me practical ways to save water at home.",
  },
  {
    icon: "energy",
    title: "Conserve Energy",
    subtitle: "Simple habits to lower electricity usage",
    prompt: "How can I reduce electricity consumption?",
  },
  {
    icon: "leaf",
    title: "Grow Green",
    subtitle: "Start a small sustainable home garden",
    prompt: "How can I start a small home garden?",
  },
];

const ecoTips = [
  {
    title: "Reduce Plastic",
    description:
      "Use reusable bags, bottles and containers instead of single-use plastic.",
    category: "Waste Reduction",
    prompt: "Give me a practical guide to reducing plastic in my daily life.",
  },
  {
    title: "Save Water",
    description: "Turn off taps when not needed and repair leaking pipes.",
    category: "Water Conservation",
    prompt: "Give me five easy ways to save water at home.",
  },
  {
    title: "Save Energy",
    description:
      "Switch off unused appliances and choose energy-efficient lighting.",
    category: "Energy",
    prompt: "How can I reduce electricity usage at home?",
  },
  {
    title: "Plant More",
    description: "Grow native plants and trees to support local biodiversity.",
    category: "Nature",
    prompt: "How can I start a small garden at home?",
  },
  {
    title: "Green Transport",
    description: "Walk, cycle or use public transport whenever possible.",
    category: "Transportation",
    prompt: "Explain the environmental benefits of green transportation.",
  },
  {
    title: "Eat Sustainably",
    description:
      "Reduce food waste and choose locally produced seasonal food.",
    category: "Food",
    prompt: "Give me a beginner's guide to sustainable eating.",
  },
];

const resources = [
  {
    title: "Recycling Guide",
    description: "Learn how to separate, reuse and recycle household waste.",
    prompt: "Explain how to separate household waste for recycling.",
  },
  {
    title: "Climate Change",
    description: "Understand climate change, its causes and its effects.",
    prompt: "Explain climate change in simple language and how we can help.",
  },
  {
    title: "Renewable Energy",
    description: "Discover solar, wind and other clean energy sources.",
    prompt: "Explain solar and wind energy and their benefits.",
  },
  {
    title: "Water Conservation",
    description: "Explore practical methods to protect and conserve water.",
    prompt: "Give me a detailed guide to water conservation.",
  },
  {
    title: "Sustainable Lifestyle",
    description: "Build everyday habits that are better for the planet.",
    prompt: "Give me a beginner-friendly sustainable lifestyle plan.",
  },
  {
    title: "Biodiversity",
    description: "Learn why plants, animals and ecosystems matter.",
    prompt: "Explain biodiversity and why protecting it is important.",
  },
];

const impactData = {
  "This Week": [
    { value: "0.4 kg", label: "Waste Reduced" },
    { value: "0.2 Trees", label: "Tree Equivalent" },
    { value: "4%", label: "Greener Footprint" },
  ],
  "This Month": [
    { value: "1.2 kg", label: "Waste Reduced" },
    { value: "0.5 Trees", label: "Tree Equivalent" },
    { value: "12%", label: "Greener Footprint" },
  ],
  "This Year": [
    { value: "14.4 kg", label: "Waste Reduced" },
    { value: "6 Trees", label: "Tree Equivalent" },
    { value: "24%", label: "Greener Footprint" },
  ],
};

const formatMarkdown = (text = "") =>
  text.replace(/<br\s*\/?>/gi, "\n");

function App() {
  // Chat states
  const [sessionId, setSessionId] = useState(createSessionId);
  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // Persistent conversation states (stored by the Spring Boot backend)
  const [conversations, setConversations] = useState([]);
  const [activeConversationId, setActiveConversationId] = useState(() => {
    const savedId = localStorage.getItem("ecolife_active_conversation_id");
    return savedId ? Number(savedId) : null;
  });
  const [conversationsLoading, setConversationsLoading] = useState(false);

  // Authentication states
  const [authUser, setAuthUser] = useState(null);
  const [authToken, setAuthToken] = useState(() => localStorage.getItem("ecolife_token"));
  const [authChecking, setAuthChecking] = useState(true);

  useEffect(() => {
    const validateSession = async () => {
      const savedToken = localStorage.getItem("ecolife_token");
      if (!savedToken) {
        setAuthChecking(false);
        return;
      }

      try {
        const response = await fetch("http://localhost:8081/api/auth/me", {
          headers: { Authorization: `Bearer ${savedToken}` },
        });
        if (!response.ok) throw new Error("Session expired");
        const user = await response.json();
        setAuthToken(savedToken);
        setAuthUser(user);
      } catch (error) {
        localStorage.removeItem("ecolife_token");
        setAuthToken(null);
        setAuthUser(null);
      } finally {
        setAuthChecking(false);
      }
    };

    validateSession();
  }, []);

  const handleAuthenticated = (token, user) => {
    localStorage.setItem("ecolife_token", token);
    setAuthToken(token);
    setAuthUser(user);
  };

  const handleLogout = () => {
    localStorage.removeItem("ecolife_token");
    setAuthToken(null);
    setAuthUser(null);
    setMessages([]);
    setConversations([]);
    setActiveConversationId(null);
    localStorage.removeItem("ecolife_active_conversation_id");
    setFeedback({});
    setCopied(null);
    setMessage("");
    setSessionId(createSessionId());
    setActiveNav("Chat");
  };

  // Navigation and layout states
  const [activeNav, setActiveNav] = useState("Chat");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [period, setPeriod] = useState("This Month");

  // Chat interaction states
  const [feedback, setFeedback] = useState({});
  const [copied, setCopied] = useState(null);

  // Settings states (currently local to this browser session)
  const [dailyGoals, setDailyGoals] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const fileRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages, loading]);

  useEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 200)}px`;
  }, [message, activeNav]);

  useEffect(() => {
    if (!sidebarOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSidebarOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [sidebarOpen]);

  // ----------------------------------
  // PERSISTENT CONVERSATION API
  // ----------------------------------

  const loadConversations = async () => {
    if (!authToken) {
      setConversations([]);
      return;
    }

    setConversationsLoading(true);
    try {
      const response = await fetch("http://localhost:8081/api/conversations", {
        headers: { Authorization: `Bearer ${authToken}` },
      });
      if (!response.ok) {
        throw new Error(`Unable to load conversations: ${response.status}`);
      }
      const data = await response.json();
      setConversations(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Unable to load conversations:", error);
    } finally {
      setConversationsLoading(false);
    }
  };

  useEffect(() => {
    if (authToken) {
      loadConversations().then(() => {
        const savedId = localStorage.getItem("ecolife_active_conversation_id");
        if (savedId) openConversation(Number(savedId));
      });
    } else {
      setConversations([]);
      setActiveConversationId(null);
      localStorage.removeItem("ecolife_active_conversation_id");
    }
    // The token is the trigger; loadConversations uses the current token.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authToken]);

  const openConversation = async (conversationId) => {
    if (loading || !authToken) return;

    try {
      const response = await fetch(
        `http://localhost:8081/api/conversations/${conversationId}`,
        { headers: { Authorization: `Bearer ${authToken}` } }
      );
      if (!response.ok) {
        throw new Error(`Unable to open conversation: ${response.status}`);
      }

      const data = await response.json();
      setActiveConversationId(data.id);
      localStorage.setItem("ecolife_active_conversation_id", String(data.id));
      setMessages(
        (data.messages || []).map((item) => ({
          sender: item.role === "user" ? "user" : "bot",
          text: item.content,
        }))
      );
      setFeedback({});
      setCopied(null);
      setActiveNav("Chat");
      setSidebarOpen(false);
    } catch (error) {
      console.error("Unable to open conversation:", error);
    }
  };

  // ----------------------------------
  // CHAT API FUNCTION
  // ----------------------------------

  const sendMessage = async (e, suggestedText) => {
    e?.preventDefault();
    const userMessage = (suggestedText ?? message).trim();
    if (!userMessage || loading || !authToken) return;

    setActiveNav("Chat");
    setSidebarOpen(false);
    setMessages((prev) => [...prev, { sender: "user", text: userMessage }]);
    setMessage("");
    setLoading(true);

    try {
      const isNewConversation = activeConversationId === null;
      const endpoint = isNewConversation
        ? "http://localhost:8081/api/conversations"
        : `http://localhost:8081/api/conversations/${activeConversationId}/messages`;

      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify({ content: userMessage }),
      });

      if (!response.ok) {
        const errorBody = await response.text();
        throw new Error(`Server error ${response.status}: ${errorBody}`);
      }

      const data = await response.json();
      if (isNewConversation) {
        setActiveConversationId(data.conversationId);
        localStorage.setItem(
          "ecolife_active_conversation_id",
          String(data.conversationId)
        );
      }

      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: data.assistantMessage?.content || "Sorry, I couldn't generate a response.",
        },
      ]);
      await loadConversations();
    } catch (error) {
      console.error("EcoLife error:", error);
      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: "I'm having trouble connecting to the server. Please check that your Python AI service and Spring Boot backend are running, then try again.",
        },
      ]);
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  };

  const startNewChat = () => {
    if (loading) return;

    setSessionId(createSessionId());
    setActiveConversationId(null);
    localStorage.removeItem("ecolife_active_conversation_id");
    setMessages([]);
    setFeedback({});
    setCopied(null);
    setActiveNav("Chat");
    setSidebarOpen(false);
    setMessage("");
    window.setTimeout(() => inputRef.current?.focus(), 0);
  };

  // ----------------------------------
  // COPY RESPONSE
  // ----------------------------------

  const copyResponse = async (text, index) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(index);
      window.setTimeout(() => setCopied(null), 1800);
    } catch (error) {
      console.error("Unable to copy:", error);
    }
  };

  // ----------------------------------
  // SHARE RESPONSE
  // ----------------------------------

  const shareResponse = async (text) => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: "EcoLife AI",
          text,
        });
      } else {
        await navigator.clipboard.writeText(text);
        alert("Response copied. You can now share it!");
      }
    } catch (error) {
      if (error.name !== "AbortError") {
        console.error("Sharing failed:", error);
      }
    }
  };

  // ----------------------------------
  // FILE ATTACHMENT
  // ----------------------------------

  const handleFile = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    setMessage(
      (prev) => `${prev}${prev ? " " : ""}[Attached: ${file.name}] `
    );

    e.target.value = "";
    inputRef.current?.focus();
  };

  // ----------------------------------
  // COMPOSER KEYBOARD HANDLER
  // ----------------------------------

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      sendMessage();
    }
  };

  // ----------------------------------
  // SIDEBAR NAVIGATION
  // ----------------------------------

  const handleNavigation = (name) => {
    setActiveNav(name);
    setSidebarOpen(false);

    if (name === "Chat") {
      window.setTimeout(() => inputRef.current?.focus(), 0);
    }
  };

  // Ask AI from any feature page
  const askAI = (prompt) => {
    sendMessage(null, prompt);
  };

  const currentImpact = impactData[period];

  if (authChecking) {
    return (
      <div className="auth-loading">
        <div className="auth-spinner" />
        <p>Checking your EcoLife session...</p>
      </div>
    );
  }

  if (!authUser || !authToken) {
    return <AuthPage onAuthenticated={handleAuthenticated} />;
  }

  return (
    <div className={`eco-app ${darkMode ? "dark-mode" : ""}`}>
      {sidebarOpen && (
        <div
          className="scrim"
          aria-hidden="true"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* ==================================
          LEFT SIDEBAR
      ================================== */}

      <aside className={`sidebar ${sidebarOpen ? "open" : ""}`}>
        <div className="side-brand">
          <div className="brand-mark" aria-hidden="true">
            <LeafIcon size={18} />
          </div>
          <div>
            <h2>EcoLife</h2>
            <p>Sustainable Living AI</p>
          </div>
        </div>

        <button
          type="button"
          className="side-new"
          onClick={startNewChat}
          disabled={loading}
        >
          <span aria-hidden="true">+</span> New Chat
        </button>

        <nav className="side-nav" aria-label="Primary navigation">
          {navigation.map((item) => (
            <button
              key={item.name}
              type="button"
              className={`nav-item ${
                activeNav === item.name ? "active" : ""
              }`}
              onClick={() => handleNavigation(item.name)}
            >
              <span className="nav-icon">
                <NavIcon name={item.name} />
              </span>
              {item.name}
            </button>
          ))}
        </nav>

        <section className="conversation-history" aria-label="Chat history">
          <div className="conversation-history-heading">
            <span>Recent chats</span>
            {conversations.length > 0 && (
              <span className="conversation-count">{conversations.length}</span>
            )}
          </div>

          {conversationsLoading && conversations.length === 0 ? (
            <p className="conversation-empty">Loading chats...</p>
          ) : conversations.length === 0 ? (
            <p className="conversation-empty">
              Your saved conversations will appear here.
            </p>
          ) : (
            <div className="conversation-list">
              {conversations.map((conversation) => (
                <button
                  key={conversation.id}
                  type="button"
                  className={`conversation-history-item ${
                    activeConversationId === conversation.id ? "active" : ""
                  }`}
                  onClick={() => openConversation(conversation.id)}
                  disabled={loading}
                  title={conversation.title}
                >
                  <span className="conversation-history-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                    </svg>
                  </span>
                  <span className="conversation-history-title">
                    {conversation.title || "New conversation"}
                  </span>
                </button>
              ))}
            </div>
          )}
        </section>

        <div className="side-foot">
          <span className="foot-dot" aria-hidden="true" />
          Together for a greener tomorrow
        </div>
      </aside>

      {/* ==================================
          MAIN CONTENT
      ================================== */}

      <main className="dashboard">
        <header className="topbar">
          <button
            type="button"
            className="menu-btn"
            aria-label="Open navigation menu"
            aria-expanded={sidebarOpen}
            onClick={() => setSidebarOpen((prev) => !prev)}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>

          <h1>{activeNav === "Chat" ? "EcoLife Assistant" : activeNav}</h1>

          <div className="topbar-right">
            <span className="auth-user-label">
              {authUser.name || authUser.email}
            </span>
            <button
              type="button"
              className="logout-btn"
              onClick={handleLogout}
              title="Sign out"
            >
              Sign out
            </button>
            <span className="status">
              <i aria-hidden="true" />
              Eco AI Ready
            </span>

            <button
              type="button"
              className="theme-btn"
              onClick={() => setDarkMode((prev) => !prev)}
              aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
              title={darkMode ? "Light mode" : "Dark mode"}
            >
              {darkMode ? (
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2" />
                  <path d="M12 20v2" />
                  <path d="m4.93 4.93 1.41 1.41" />
                  <path d="m17.66 17.66 1.41 1.41" />
                  <path d="M2 12h2" />
                  <path d="M20 12h2" />
                  <path d="m6.34 17.66-1.41 1.41" />
                  <path d="m19.07 4.93-1.41 1.41" />
                </svg>
              ) : (
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                </svg>
              )}
            </button>
          </div>
        </header>

        <div className="content">
          {/* ==================================
              CHAT PAGE
          ================================== */}

          {activeNav === "Chat" && (
            <section className="chat-view">
              <div className="conversation">
                <div className="thread">
                  {messages.length === 0 && !loading ? (
                    <div className="empty-state">
                      <span className="eco-pill">
                        <LeafIcon size={14} />
                        Sustainable Living Companion
                      </span>
                      <h2>How can I help you live greener?</h2>
                      <p>
                        Ask anything about recycling, saving water, clean
                        energy, or everyday sustainable habits.
                      </p>

                      <div className="suggestions">
                        {quickTips.map((tip) => (
                          <button
                            key={tip.title}
                            type="button"
                            className="suggestion"
                            onClick={() => askAI(tip.prompt)}
                            disabled={loading}
                          >
                            <span className="suggestion-icon">
                              <TipBadgeIcon type={tip.icon} />
                            </span>
                            <span className="suggestion-copy">
                              <strong>{tip.title}</strong>
                              <span>{tip.subtitle}</span>
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <>
                      {messages.map((msg, index) => (
                        <div key={index} className={`msg ${msg.sender}`}>
                          {msg.sender === "bot" && (
                            <div className="avatar" aria-hidden="true">
                              <LeafIcon size={15} />
                            </div>
                          )}

                          <div className="msg-body">
                            <div className="bubble">
                              <div className="markdown-content">
                                <ReactMarkdown
                                  remarkPlugins={[remarkGfm]}
                                  rehypePlugins={[rehypeHighlight]}
                                >
                                  {formatMarkdown(msg.text)}
                                </ReactMarkdown>
                              </div>
                            </div>

                            {msg.sender === "bot" && (
                              <div className="actions">
                                <button
                                  type="button"
                                  className={
                                    feedback[index] === "up" ? "selected" : ""
                                  }
                                  onClick={() =>
                                    setFeedback((prev) => ({
                                      ...prev,
                                      [index]: "up",
                                    }))
                                  }
                                >
                                  Helpful
                                </button>

                                <button
                                  type="button"
                                  className={
                                    feedback[index] === "down"
                                      ? "selected"
                                      : ""
                                  }
                                  onClick={() =>
                                    setFeedback((prev) => ({
                                      ...prev,
                                      [index]: "down",
                                    }))
                                  }
                                >
                                  Not helpful
                                </button>

                                <button
                                  type="button"
                                  onClick={() => shareResponse(msg.text)}
                                >
                                  Share
                                </button>

                                <button
                                  type="button"
                                  onClick={() => copyResponse(msg.text, index)}
                                >
                                  {copied === index ? "Copied" : "Copy"}
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      ))}

                      {loading && (
                        <div className="msg bot" aria-live="polite">
                          <div className="avatar" aria-hidden="true">
                            <LeafIcon size={15} />
                          </div>
                          <div className="msg-body">
                            <div
                              className="typing"
                              aria-label="EcoLife Assistant is thinking"
                            >
                              <span />
                              <span />
                              <span />
                            </div>
                          </div>
                        </div>
                      )}
                    </>
                  )}

                  <span ref={messagesEndRef} aria-hidden="true" />
                </div>
              </div>

              <div className="composer-wrap">
                <form className="composer" onSubmit={sendMessage}>
                  <button
                    type="button"
                    className="attach"
                    title="Attach a file"
                    aria-label="Attach a file"
                    onClick={() => fileRef.current?.click()}
                    disabled={loading}
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" />
                    </svg>
                  </button>

                  <input
                    ref={fileRef}
                    type="file"
                    hidden
                    onChange={handleFile}
                    accept=".pdf,.txt,.doc,.docx,.jpg,.jpeg,.png"
                  />

                  <textarea
                    ref={inputRef}
                    rows={1}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Message EcoLife..."
                    aria-label="Message EcoLife"
                    disabled={loading}
                  />

                  <button
                    className="send"
                    type="submit"
                    disabled={loading || !message.trim()}
                    title="Send message"
                    aria-label="Send message"
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <line x1="12" y1="19" x2="12" y2="5" />
                      <polyline points="5 12 12 5 19 12" />
                    </svg>
                  </button>
                </form>

                <p className="composer-note">
                  EcoLife AI can make mistakes. Verify important information.
                </p>
              </div>
            </section>
          )}

          {/* ==================================
              ECO TIPS PAGE
          ================================== */}

          {activeNav === "Eco Tips" && (
            <div className="page">
              <section className="feature-page">
                <div className="feature-header">
                  <span className="label">LIVE GREENER</span>
                  <h2>Eco-Friendly Tips</h2>
                  <p>
                    Small changes in your daily routine can make a big
                    difference to our planet.
                  </p>
                </div>

                <div className="daily-challenge">
                  <div>
                    <span className="label">DAILY ECO CHALLENGE</span>
                    <h3>Carry a reusable water bottle today</h3>
                    <p>
                      Avoid single-use plastic bottles and make a simple
                      sustainable choice.
                    </p>
                  </div>

                  <button
                    type="button"
                    className="feature-action secondary"
                    onClick={() =>
                      askAI(
                        "How can I build a habit of carrying a reusable water bottle and cutting out single-use plastic?"
                      )
                    }
                    disabled={loading}
                  >
                    Try with AI →
                  </button>
                </div>

                <div className="feature-grid">
                  {ecoTips.map((tip) => (
                    <article className="feature-card" key={tip.title}>
                      <span className="feature-category">{tip.category}</span>
                      <h3>{tip.title}</h3>
                      <p>{tip.description}</p>
                      <button
                        type="button"
                        className="feature-action"
                        onClick={() => askAI(tip.prompt)}
                        disabled={loading}
                      >
                        Explore with AI →
                      </button>
                    </article>
                  ))}
                </div>
              </section>
            </div>
          )}

          {/* ==================================
              MY IMPACT PAGE
          ================================== */}

          {activeNav === "My Impact" && (
            <div className="page">
              <section className="feature-page">
                <div className="feature-header">
                  <span className="label">YOUR GREEN JOURNEY</span>
                  <h2>My Environmental Impact</h2>
                  <p>
                    See your sustainability progress and learn how everyday
                    choices can help the environment.
                  </p>
                </div>

                <div className="impact-controls">
                  <label htmlFor="impact-period">Select period:</label>
                  <select
                    id="impact-period"
                    value={period}
                    onChange={(e) => setPeriod(e.target.value)}
                  >
                    <option>This Week</option>
                    <option>This Month</option>
                    <option>This Year</option>
                  </select>
                </div>

                <div className="impact-grid">
                  <article className="impact-card">
                    <p>CO₂ Emissions Avoided</p>
                    <h3>2.5 kg</h3>
                  </article>

                  {currentImpact.map((item) => (
                    <article className="impact-card" key={item.label}>
                      <p>{item.label}</p>
                      <h3>{item.value}</h3>
                    </article>
                  ))}
                </div>

                <div className="impact-message">
                  <div>
                    <h3>Keep Growing</h3>
                    <p>
                      Every reusable bag, saved drop of water and energy-saving
                      habit contributes to a healthier planet.
                    </p>
                  </div>

                  <button
                    type="button"
                    className="feature-action"
                    onClick={() =>
                      askAI(
                        "Create a practical weekly sustainability plan for me."
                      )
                    }
                    disabled={loading}
                  >
                    Get My Green Action Plan →
                  </button>
                </div>

                <p className="demo-note">
                  These are illustrative demo figures. They are not calculated
                  from measured personal activity.
                </p>
              </section>
            </div>
          )}

          {/* ==================================
              RESOURCES PAGE
          ================================== */}

          {activeNav === "Resources" && (
            <div className="page">
              <section className="feature-page">
                <div className="feature-header">
                  <span className="label">LEARN AND DISCOVER</span>
                  <h2>Sustainability Resources</h2>
                  <p>
                    Explore useful topics and learn how to make environmentally
                    responsible choices.
                  </p>
                </div>

                <div className="feature-grid">
                  {resources.map((resource) => (
                    <article className="feature-card" key={resource.title}>
                      <h3>{resource.title}</h3>
                      <p>{resource.description}</p>
                      <button
                        type="button"
                        className="feature-action"
                        onClick={() => askAI(resource.prompt)}
                        disabled={loading}
                      >
                        Learn with AI →
                      </button>
                    </article>
                  ))}
                </div>

                <div className="impact-message">
                  <div>
                    <h3>Need help learning something?</h3>
                    <p>
                      Ask EcoLife Assistant to explain any sustainability topic
                      in simple language.
                    </p>
                  </div>

                  <button
                    type="button"
                    className="feature-action"
                    onClick={() =>
                      askAI(
                        "Teach me the most important things about sustainable living."
                      )
                    }
                    disabled={loading}
                  >
                    Ask EcoLife AI →
                  </button>
                </div>
              </section>
            </div>
          )}

          {/* ==================================
              SETTINGS PAGE
          ================================== */}

          {activeNav === "Settings" && (
            <div className="page">
              <section className="feature-page">
                <div className="feature-header">
                  <span className="label">PERSONALIZE YOUR EXPERIENCE</span>
                  <h2>Settings</h2>
                  <p>Manage your EcoLife preferences.</p>
                </div>

                <div className="settings-container">
                  <div className="settings-section">
                    <h3>Sustainability Preferences</h3>

                    <div className="setting-item">
                      <div>
                        <h4>Daily Eco Goals</h4>
                        <p>
                          Enable daily reminders to follow sustainable habits.
                        </p>
                      </div>

                      <label className="setting-switch">
                        <input
                          type="checkbox"
                          checked={dailyGoals}
                          onChange={(e) => setDailyGoals(e.target.checked)}
                        />
                        <span className="setting-slider" />
                      </label>
                    </div>

                    <div className="setting-item">
                      <div>
                        <h4>Notifications</h4>
                        <p>
                          Enable or disable sustainability notifications.
                        </p>
                      </div>

                      <label className="setting-switch">
                        <input
                          type="checkbox"
                          checked={notifications}
                          onChange={(e) => setNotifications(e.target.checked)}
                        />
                        <span className="setting-slider" />
                      </label>
                    </div>
                  </div>

                  <div className="settings-section">
                    <h3>Appearance</h3>

                    <div className="setting-item">
                      <div>
                        <h4>Dark Mode</h4>
                        <p>Switch the application appearance.</p>
                      </div>

                      <label className="setting-switch">
                        <input
                          type="checkbox"
                          checked={darkMode}
                          onChange={(e) => setDarkMode(e.target.checked)}
                        />
                        <span className="setting-slider" />
                      </label>
                    </div>
                  </div>

                  <div className="settings-section">
                    <h3>Chat Preferences</h3>

                    <div className="setting-item">
                      <div>
                        <h4>Start a New Conversation</h4>
                        <p>
                          Clear the current conversation and start again.
                        </p>
                      </div>

                      <button
                        type="button"
                        className="feature-action secondary"
                        onClick={startNewChat}
                        disabled={loading}
                      >
                        + New Chat
                      </button>
                    </div>
                  </div>

                  <p className="demo-note">
                    Settings currently apply only to the active React session.
                    They are not saved to a user account or database.
                  </p>
                </div>
              </section>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
