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

import { assistantAPI } from "../services/api";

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
    "Hello! I'm CivicLens Intelligence, your civic assistance companion. I can help you understand civic issues, identify responsible departments, assess urgency, and navigate the reporting process.\n\nWhat would you like help with today?",
};


function AIAssistant() {

  const [messages, setMessages] = useState([initialMessage]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");


  // Send message to backend
  const handleSend = async (text = input) => {

    const trimmed = text.trim();

    if (!trimmed || loading) return;

    const userMessage = {
      role: "user",
      content: trimmed,
    };

    setMessages((previous) => [
      ...previous,
      userMessage,
    ]);

    setInput("");
    setError("");
    setLoading(true);

    try {

      const response = await assistantAPI.chat(trimmed);

      const assistantMessage = {
        role: "assistant",
        content: response.reply,
        analysis: response.analysis,
      };

      setMessages((previous) => [
        ...previous,
        assistantMessage,
      ]);

    } catch (err) {

      console.error("Assistant API error:", err);

      setError(
        err.response?.data?.detail ||
        "Unable to connect to CivicLens Assistant. Please check whether the backend is running and try again."
      );

    } finally {

      setLoading(false);

    }
  };


  // Start a new conversation
  const handleNewChat = () => {

    setMessages([initialMessage]);
    setInput("");
    setError("");
    setLoading(false);

  };


  // Enter to send, Shift + Enter for new line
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

        <button
          className="ai-new-chat"
          onClick={handleNewChat}
          disabled={loading}
        >
          <Plus size={18} />
          New Conversation
        </button>

      </div>


      {/* AI WORKSPACE */}

      <div className="ai-workspace">

        {/* CHAT SECTION */}

        <section className="ai-chat-section">


          {/* CHAT HEADER */}

          <div className="ai-chat-header">

            <div className="ai-bot-avatar">
              <Bot size={23} />
              <span></span>
            </div>

            <div className="ai-chat-title">

              <h3>CivicLens Intelligence</h3>

              <span>
                <span className="ai-online-dot"></span>
                Local Assistant · Active
              </span>

            </div>

            <button
              className="ai-clear-btn"
              onClick={handleNewChat}
              title="Clear conversation"
              disabled={loading}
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


                {/* SUGGESTIONS */}

                <div className="ai-suggestions">

                  {suggestions.map((item) => {

                    const Icon = item.icon;

                    return (

                      <button
                        className="ai-suggestion-card"
                        key={item.title}
                        onClick={() => handleSend(item.prompt)}
                        disabled={loading}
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

                      <p style={{ whiteSpace: "pre-wrap" }}>
                        {message.content.replace(/\*\*(.*?)\*\*/g, "$1")}
                      </p>

                    </div>

                  </div>

                ))}


                {/* LOADING INDICATOR */}

                {loading && (

                  <div className="ai-message assistant-message">

                    <div className="ai-message-avatar">
                      <Bot size={18} />
                    </div>

                    <div className="ai-message-content">

                      <span className="ai-message-author">
                        CivicLens AI
                      </span>

                      <p>Analyzing your message...</p>

                    </div>

                  </div>

                )}


                {/* ERROR MESSAGE */}

                {error && (

                  <div className="ai-demo-notice">
                    <AlertTriangle size={15} />
                    {error}
                  </div>

                )}


                {/* TRANSPARENCY NOTICE */}

                <div className="ai-demo-notice">
                  <Zap size={15} />
                  Responses currently use a local rule-based analysis engine.
                  They are preliminary and should be verified.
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
                disabled={loading}
              />

              <button
                className="ai-send-btn"
                onClick={() => handleSend()}
                disabled={!input.trim() || loading}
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


          {/* CAPABILITIES */}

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
                <h4>Civic Guidance</h4>
                <p>Provide preliminary civic assistance.</p>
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


          {/* SYSTEM STATUS */}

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
              <span>Local Rule Engine</span>
              <strong className="status-ready">Active</strong>
            </div>

            <div className="ai-status-row">
              <span>LLM Integration</span>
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


          {/* RESPONSIBLE AI */}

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