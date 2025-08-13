import React from 'react';
import './HomePage.css';

const HomePage = ({ onNavigate }) => {
  return (
    <div className="page">
      <div className="hero-section">
        <h1>Welcome to AgenticAI</h1>
        <p className="hero-subtitle">
          Harness the power of Azure OpenAI through our intelligent chat interface
        </p>
        {onNavigate && (
          <button className="cta-button" onClick={() => onNavigate('chat')}>
            Get Started - Try Chat
          </button>
        )}
        <div className="features">
          <div className="feature-card">
            <div className="feature-icon">🤖</div>
            <h3>AI-Powered Chat</h3>
            <p>Engage with advanced Azure OpenAI models for intelligent conversations and assistance.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>Real-time Responses</h3>
            <p>Get instant responses powered by cutting-edge artificial intelligence technology.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🎯</div>
            <h3>Business Ready</h3>
            <p>Professional-grade solution designed for enterprise and business applications.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
