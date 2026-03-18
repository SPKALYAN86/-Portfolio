import React from 'react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <h2 className="section-title animate-up delay-100">About Me</h2>
        <div className="about-content grid grid-2">
          <div className="about-text animate-up delay-200">
            <p>
              Hello! I'm Sukalyan Panda, an enthusiastic developer with a strong foundation in modern web technologies. 
              I enjoy bridging the gap between elegant design and complex functionality.
            </p>
            <p>
              My expertise lies in building responsive, immersive applications using <strong>React, HTML, CSS, and JavaScript</strong>. 
              I have a keen interest in decentralized systems, always exploring the evolving landscape of Web3 and blockchain development.
            </p>
            <div className="personal-touch">
              <h3>Beyond the screen</h3>
              <p>
                When I'm not coding, I love staying active and exploring other passions:
              </p>
              <ul className="hobbies-list">
                <li>🏏 Playing Cricket & ⚽ Football</li>
                <li>🌱 Nurturing my garden</li>
                <li>🎤 Singing modern Bollywood and classic Bengali music</li>
              </ul>
            </div>
          </div>
          <div className="about-visual animate-up delay-300">
            <div className="skills-card glass">
              <h3>Technical Arsenal</h3>
              <div className="skills-grid">
                <div className="skill-item">
                  <span className="skill-name">React</span>
                  <div className="progress-bar"><div className="progress" style={{width: '90%'}}></div></div>
                </div>
                <div className="skill-item">
                  <span className="skill-name">JavaScript (ES6+)</span>
                  <div className="progress-bar"><div className="progress" style={{width: '85%'}}></div></div>
                </div>
                <div className="skill-item">
                  <span className="skill-name">HTML & CSS</span>
                  <div className="progress-bar"><div className="progress" style={{width: '95%'}}></div></div>
                </div>
                <div className="skill-item">
                  <span className="skill-name">Web3 / Blockchain</span>
                  <div className="progress-bar"><div className="progress" style={{width: '75%'}}></div></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
