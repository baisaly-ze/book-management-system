import React from "react";

const AIChatbotPanel = () => {
  return (
    <div className="panel">

      <h3>🤖 AI Chatbot</h3>

      <div className="ai-coming-card">

        <div className="ai-blur-overlay"></div>

        <div className="ai-content">

          <p className="ai-title">
            AI Reading Assistant
          </p>

          <p className="ai-text">
            Get smart book recommendations & insights
          </p>

          <button
            className="coming-btn"
            disabled
          >
            🚀 Coming Soon
          </button>

        </div>

      </div>

    </div>
  );
};

export default AIChatbotPanel;