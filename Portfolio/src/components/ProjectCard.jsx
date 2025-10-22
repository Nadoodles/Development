import React from 'react';
import './ProjectCard.css';

const ProjectCard = ({ project, showFullDetails = false }) => {
  const { title, description, category, technologies, status, githubUrl, liveUrl, highlights } = project;

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return '#28a745';
      case 'in-progress': return '#ffc107';
      case 'planned': return '#6c757d';
      default: return '#6c757d';
    }
  };

  return (
    <div className="project-card">
      <div className="project-header">
        <div className="project-category" style={{ backgroundColor: category.color }}>
          <span className="category-icon">{category.icon}</span>
          <span className="category-name">{category.name}</span>
        </div>
        <div 
          className="project-status" 
          style={{ backgroundColor: getStatusColor(status) }}
        >
          {status.replace('-', ' ').toUpperCase()}
        </div>
      </div>

      <h3 className="project-title">{title}</h3>
      <p className="project-description">{description}</p>

      <div className="project-technologies">
        {technologies.map((tech, index) => (
          <span 
            key={index} 
            className="tech-tag"
            style={{ backgroundColor: tech.color + '20', color: tech.color }}
          >
            {tech.name}
          </span>
        ))}
      </div>

      {showFullDetails && highlights && (
        <div className="project-highlights">
          <h4>Key Features:</h4>
          <ul>
            {highlights.map((highlight, index) => (
              <li key={index}>{highlight}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="project-links">
        {githubUrl && (
          <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
            GitHub
          </a>
        )}
        {liveUrl && (
          <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="btn">
            Live Demo
          </a>
        )}
      </div>
    </div>
  );
};

export default ProjectCard;