import React, { useEffect } from 'react';
import ThemeToggle from './components/ThemeToggle';
import Hero from './components/Hero';
import Projects from './components/Projects';
import About from './components/About';
import Contact from './components/Contact';
import CustomCursor from './components/CustomCursor';
import ScrollProgress from './components/ScrollProgress';
function App() {
  useEffect(() => {
    // Basic Intersection Observer to trigger scroll animations
    const elements = document.querySelectorAll('.animate-up');

    // Initially pause animation but preserve styling properties
    elements.forEach(el => {
      el.style.animationPlayState = 'paused';
    });

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.animationPlayState = 'running';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    elements.forEach(el => observer.observe(el));

    // Fix header on scroll
    const handleScroll = () => {
      const header = document.querySelector('.app-header');
      if (window.scrollY > 50) {
        header.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
      } else {
        header.style.boxShadow = 'none';
      }
    };
    window.addEventListener('scroll', handleScroll);

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className="app-container">
      <div className="bg-grid"></div>
      <ScrollProgress />
      <CustomCursor />
      <header className="app-header">
        <div className="container header-content">
          <div className="logo"><a href="#" style={{ color: 'inherit' }}>SP.</a></div>
          <div className="nav-links">
            <nav>
              <a href="#hero">Home</a>
              <a href="#projects">Work</a>
              <a href="#about">About</a>
              <a href="#contact">Contact</a>
              <ThemeToggle />
            </nav>
          </div>
        </div>
      </header>

      <main>
        <Hero />
        <Projects />
        <About />
        <Contact />
      </main>

      <footer style={{ padding: '2rem 0', textAlign: 'center', backgroundColor: 'var(--bg-secondary)', borderTop: '1px solid var(--border)' }}>
        <div className="container" style={{ color: 'var(--text-secondary)' }}>
          <p>© {new Date().getFullYear()} Sukalyan  Panda. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
