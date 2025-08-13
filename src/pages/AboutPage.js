import React from 'react';
import './AboutPage.css';

const AboutPage = () => {
  return (
    <div className="page">
      <div className="about-content">
        <h1>About AgenticAI</h1>
        <div className="about-sections">
          <section className="about-section">
            <h2>Our Mission</h2>
            <p>
              AgenticAI is dedicated to democratizing access to advanced artificial intelligence 
              capabilities through our intuitive chat interface powered by Azure OpenAI. We believe 
              that AI should be accessible, reliable, and beneficial for businesses and individuals alike.
            </p>
          </section>
          
          <section className="about-section">
            <h2>Technology Stack</h2>
            <div className="tech-grid">
              <div className="tech-item">
                <strong>Frontend:</strong> React with JavaScript
              </div>
              <div className="tech-item">
                <strong>Backend:</strong> .NET Core Web API
              </div>
              <div className="tech-item">
                <strong>AI Engine:</strong> Azure OpenAI Services
              </div>
              <div className="tech-item">
                <strong>Deployment:</strong> Docker & Docker Compose
              </div>
            </div>
          </section>
          
          <section className="about-section">
            <h2>Key Features</h2>
            <ul className="features-list">
              <li>Real-time chat interface with Azure OpenAI integration</li>
              <li>Professional, business-friendly design</li>
              <li>Light and dark theme support</li>
              <li>Responsive design for all devices</li>
              <li>Chat history preservation</li>
              <li>RESTful API architecture</li>
              <li>Comprehensive testing suite</li>
            </ul>
          </section>
          
          <section className="about-section">
            <h2>Our Team</h2>
            <p>
              Built by a dedicated team of developers passionate about AI technology and 
              user experience. We combine expertise in cloud computing, artificial intelligence, 
              and modern web development to deliver cutting-edge solutions.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
