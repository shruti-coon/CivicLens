import { useState } from "react";

import {
  Bot,
  Send,
  Sparkles,
  Plus,
  User,
  Trash2,
  ArrowUpRight,
  ShieldCheck,
  MapPin,
  AlertTriangle,
  Lightbulb,
  MessageSquare,
  Zap,
} from "lucide-react";

import "./AIAssistant.css";

const suggestions = [
  {
    icon: AlertTriangle,
    title: "Report a civic problem",
    description: "Get help understanding and reporting an issue.",
    prompt: "How do I report a civic problem in my area?",
  },
  {
    icon: MapPin,
    title: "Find the right authority",
    description: "Understand which department handles your issue.",
    prompt: "Which authority handles road damage and potholes?",
  },
  {
    icon: ShieldCheck,
    title: "Understand complaint status",
    description: "Learn what different complaint statuses mean.",
    prompt: "What happens after I submit a civic complaint?",
  },
  {
    icon: Lightbulb,
    title: "Get civic guidance",
    description: "Explore practical steps for common civic issues.",
    prompt: "What should I do if garbage is not collected?",
  },
];

const initialMessage = {
  role: "assistant",
  content:
    "Hello! I'm CivicLens Intelligence, your civic assistance companion. I can help you understand civic issues, prepare complaints, and navigate the reporting process.\n\nWhat would you like help with today?",
};

function AIAssistant() {
  const [messages, setMessages] = useState([initialMessage]);
  const [input, setInput] = useState("");

  const handleSend = (text = input) => {
    const trimmed = text.trim();

    if (!trimmed) return;

    const userMessage = {
      role: "user",
      content: trimmed,
    };

    setMessages((previous) => [...previous, userMessage]);
    setInput("");
  };

  const handleNewChat = () => {
    setMessages([initialMessage]);
    setInput("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="ai-page">

      {/* PAGE HEADER */}

      <div className="ai-page-header">
        <div>
          <div className="ai-eyebrow">
            <Sparkles size={15} />
            CIVIC INTELLIGENCE
          </div>

          <h1>AI Assistant</h1>

          <p>
            Your intelligent companion for understanding and
            navigating civic challenges.
          </p>
        </div>

        <button className="ai-new-chat" onClick={handleNewChat}>
          <Plus size={18} />
          New Conversation
        </button>
      </div>

      {/* AI WORKSPACE */}

      <div className="ai-workspace">

        {/* CHAT SECTION */}

        <section className="ai-chat-section">

          <div className="ai-chat-header">
            <div className="ai-bot-avatar">
              <Bot size={23} />
              <span></span>
            </div>

            <div className="ai-chat-title">
              <h3>CivicLens Intelligence</h3>
              <span>
                <span className="ai-online-dot"></span>
                Assistant interface · Demo mode
              </span>
            </div>

            <button
              className="ai-clear-btn"
              onClick={handleNewChat}
              title="Clear conversation"
            >
              <Trash2 size={17} />
            </button>
          </div>

          {/* MESSAGES */}

          <div className="ai-messages">

            {messages.length === 1 ? (

              <div className="ai-welcome">

                <div className="ai-welcome-icon">
                  <Sparkles size={30} />
                </div>

                <h2>How can I help your community?</h2>

                <p>
                  Ask me about civic complaints, reporting procedures,
                  local infrastructure problems, and more.
                </p>

                <div className="ai-suggestions">

                  {suggestions.map((item) => {
                    const Icon = item.icon;

                    return (
                      <button
                        className="ai-suggestion-card"
                        key={item.title}
                        onClick={() => handleSend(item.prompt)}
                      >
                        <div className="ai-suggestion-icon">
                          <Icon size={19} />
                        </div>

                        <div>
                          <h4>{item.title}</h4>
                          <p>{item.description}</p>
                        </div>

                        <ArrowUpRight size={16} />
                      </button>
                    );
                  })}

                </div>

              </div>

            ) : (

              <div className="ai-message-list">

                {messages.map((message, index) => (

                  <div
                    key={index}
                    className={`ai-message ${
                      message.role === "user"
                        ? "user-message"
                        : "assistant-message"
                    }`}
                  >

                    <div className="ai-message-avatar">
                      {message.role === "user" ? (
                        <User size={17} />
                      ) : (
                        <Bot size={18} />
                      )}
                    </div>

                    <div className="ai-message-content">
                      <span className="ai-message-author">
                        {message.role === "user"
                          ? "You"
                          : "CivicLens AI"}
                      </span>

                      <p>{message.content}</p>
                    </div>

                  </div>

                ))}

                <div className="ai-demo-notice">
                  <Zap size={15} />
                  Messages are currently local UI demonstrations.
                  AI responses will be enabled after backend integration.
                </div>

              </div>

            )}

          </div>

          {/* INPUT */}

          <div className="ai-input-area">

            <div className="ai-input-box">

              <textarea
                placeholder="Ask anything about civic issues..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                rows={1}
              />

              <button
                className="ai-send-btn"
                onClick={() => handleSend()}
                disabled={!input.trim()}
                title="Send message"
              >
                <Send size={18} />
              </button>

            </div>

            <p>
              <ShieldCheck size={13} />
              CivicLens AI can make mistakes. Verify important
              information with official sources.
            </p>

          </div>

        </section>

        {/* RIGHT INFORMATION PANEL */}

        <aside className="ai-side-panel">

          <div className="ai-side-card ai-capabilities">

            <div className="ai-side-heading">
              <Sparkles size={18} />
              <h3>AI Capabilities</h3>
            </div>

            <div className="ai-capability">
              <div className="capability-icon purple">
                <MessageSquare size={18} />
              </div>

              <div>
                <h4>Complaint Understanding</h4>
                <p>Interpret and structure civic complaints.</p>
              </div>
            </div>

            <div className="ai-capability">
              <div className="capability-icon blue">
                <Zap size={18} />
              </div>

              <div>
                <h4>Smart Classification</h4>
                <p>Identify issue categories and urgency.</p>
              </div>
            </div>

            <div className="ai-capability">
              <div className="capability-icon green">
                <ShieldCheck size={18} />
              </div>

              <div>
                <h4>Verified Guidance</h4>
                <p>Provide guidance grounded in civic sources.</p>
              </div>
            </div>

            <div className="ai-capability">
              <div className="capability-icon orange">
                <MapPin size={18} />
              </div>

              <div>
                <h4>Authority Suggestions</h4>
                <p>Recommend relevant civic departments.</p>
              </div>
            </div>

          </div>

          <div className="ai-side-card ai-system-status">

            <div className="ai-side-heading">
              <ActivityIcon />
              <h3>System Overview</h3>
            </div>

            <div className="ai-status-row">
              <span>Interface</span>
              <strong className="status-ready">Ready</strong>
            </div>

            <div className="ai-status-row">
              <span>LLM Connection</span>
              <strong className="status-pending">Pending</strong>
            </div>

            <div className="ai-status-row">
              <span>RAG Pipeline</span>
              <strong className="status-pending">Planned</strong>
            </div>

            <div className="ai-status-row">
              <span>LangGraph Workflow</span>
              <strong className="status-pending">Planned</strong>
            </div>

          </div>

          <div className="ai-side-note">
            <ShieldCheck size={19} />

            <div>
              <h4>Responsible AI</h4>
              <p>
                Important civic decisions should involve human
                verification. AI suggestions are not official
                government decisions.
              </p>
            </div>
          </div>

        </aside>

      </div>

    </div>
  );
}

function ActivityIcon() {
  return <Zap size={18} />;
}

export default AIAssistant;