import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import ProjectCard from '../components/ProjectCard';
import { sampleProjects, PROJECT_CATEGORIES, TECHNOLOGIES } from '../data/projects';
import './Projects.css';

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedTech, setSelectedTech] = useState('all');

  const filteredProjects = sampleProjects.filter(project => {
    const categoryMatch = selectedCategory === 'all' || project.category === PROJECT_CATEGORIES[selectedCategory];
    const techMatch = selectedTech === 'all' || project.technologies.some(tech => tech.name === selectedTech);
    return categoryMatch && techMatch;
  });

  return (
    <main className="projects-main">
      <div className="projects-content">
        <div className="projects-header">
          <h2>My Projects</h2>
          <p>Explore my work across different technologies and domains</p>
          <Link to="/" className="btn btn-secondary">← Back to Home</Link>
        </div>

        <div className="projects-filters">
          <div className="filter-group">
            <label htmlFor="category-filter">Filter by Category:</label>
            <select 
              id="category-filter"
              value={selectedCategory} 
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="filter-select"
            >
              <option value="all">All Categories</option>
              {Object.keys(PROJECT_CATEGORIES).map(key => (
                <option key={key} value={key}>
                  {PROJECT_CATEGORIES[key].name}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label htmlFor="tech-filter">Filter by Technology:</label>
            <select 
              id="tech-filter"
              value={selectedTech} 
              onChange={(e) => setSelectedTech(e.target.value)}
              className="filter-select"
            >
              <option value="all">All Technologies</option>
              {Object.values(TECHNOLOGIES).map(tech => (
                <option key={tech.name} value={tech.name}>
                  {tech.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="projects-grid">
          {filteredProjects.length > 0 ? (
            filteredProjects.map(project => (
              <ProjectCard 
                key={project.id} 
                project={project} 
                showFullDetails={true}
              />
            ))
          ) : (
            <div className="no-projects">
              <p>No projects match the selected filters.</p>
            </div>
          )}
        </div>

        <div className="projects-cta">
          <p>Want to collaborate or have a project idea?</p>
          <button className="btn">Get in Touch</button>
        </div>
      </div>
    </main>
  );
};

export default Projects;