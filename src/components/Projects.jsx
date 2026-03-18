import React from 'react';
import './Projects.css';

const projectsData = [
  {
    title: 'Interactive Chess Game',
    description: 'A fully functional and interactive chess game built from scratch using pure HTML, CSS, and JavaScript. Features valid move detection and a sleek UI.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    link: '#',
    imageType: 'chess'
  },
  {
    title: 'Recent Hackathon Experience',
    description: 'Collaborated with a team of developers under intense pressure to build an innovative Web3 DApp. Won special recognition for UI/UX design and smart contract integration.',
    tech: ['React', 'Web3', 'Blockchain'],
    link: '#',
    imageType: 'hackathon'
  }
];

const Projects = () => {
  const handleMouseMove = (e, index) => {
    const card = document.getElementById(`project-card-${index}`);
    if (!card) return;
    
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Set CSS variables for shimmer
    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);

    // Calculate rotation based on cursor position (-10 to 10 degrees)
    const xRotation = -((y - rect.height / 2) / rect.height) * 20; 
    const yRotation = ((x - rect.width / 2) / rect.width) * 20;

    card.style.transform = `perspective(1000px) rotateX(${xRotation}deg) rotateY(${yRotation}deg) scale3d(1.02, 1.02, 1.02)`;
  };

  const handleMouseLeave = (index) => {
    const card = document.getElementById(`project-card-${index}`);
    if (card) {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    }
  };

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <h2 className="section-title animate-up delay-100">Featured Projects</h2>
        <div className="grid grid-2 projects-grid">
          {projectsData.map((project, index) => (
            <div 
              id={`project-card-${index}`}
              key={index} 
              className={`project-card glass animate-up delay-${(index + 2) * 100}`}
              onMouseMove={(e) => handleMouseMove(e, index)}
              onMouseLeave={() => handleMouseLeave(index)}
            >
              <div className="shimmer-beam"></div>
              <div className={`project-image-placeholder ${project.imageType}`}></div>
              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tech-stack">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="tech-tag">{tech}</span>
                  ))}
                </div>
                <a href={project.link} className="project-link">
                  View Project <span className="arrow">→</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
