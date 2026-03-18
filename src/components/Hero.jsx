import React, { useEffect, useRef } from 'react';
import './Hero.css';
import ParticlesBackground from './ParticlesBackground';

const Hero = () => {
  const shapesRef = useRef([]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const xPos = (clientX / window.innerWidth - 0.5) * 2;
      const yPos = (clientY / window.innerHeight - 0.5) * 2;

      shapesRef.current.forEach((shape, index) => {
        const speed = (index + 1) * 20;
        if (shape) {
          shape.style.transform = `translate(${xPos * speed}px, ${yPos * speed}px)`;
        }
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section id="hero" className="hero-section">
      <ParticlesBackground />
      <div ref={el => shapesRef.current[0] = el} className="hero-shape shape-1"></div>
      <div ref={el => shapesRef.current[1] = el} className="hero-shape shape-2"></div>
      <div ref={el => shapesRef.current[2] = el} className="hero-shape shape-3"></div>
      <div className="container hero-content">
        <div className="hero-text">
          <h1 className="animate-up delay-100">
            Hi, I'm <span className="highlight-text">Sukalyan Panda</span>
          </h1>
          <div className="subtitle animate-up delay-200" style={{ maxWidth: '100%', overflow: 'hidden' }}>
            <p className="typewriter-text">Passionate about modern web development, blockchain, and Web3.</p>
            <p className="delay-300" style={{ opacity: 0, animation: 'fadeInUp 0.8s forwards 3s' }}>Building the decentralized future with sleek, immersive experiences.</p>
          </div>
          <div className="action-buttons animate-up delay-300">
            <a href="#projects" className="btn btn-primary">View My Work</a>
            <a href="#about" className="btn btn-secondary">More About Me</a>
          </div>
        </div>
        <div className="orbital-container animate-up delay-400">
          <div className="orbital-icon icon-1">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
          </div>
          <div className="orbital-icon icon-2">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
          </div>
          <div className="orbital-icon icon-3">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
