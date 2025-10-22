// Project categories and their associated technologies
export const PROJECT_CATEGORIES = {
  WEB_DEVELOPMENT: {
    name: 'Web Development',
    icon: '🌐',
    color: '#0078d4'
  },
  MOBILE_DEVELOPMENT: {
    name: 'Mobile Development',
    icon: '📱',
    color: '#ff6b35'
  },
  DATA_SCIENCE: {
    name: 'Data Science',
    icon: '📊',
    color: '#28a745'
  },
  MACHINE_LEARNING: {
    name: 'Machine Learning',
    icon: '🤖',
    color: '#6f42c1'
  },
  DESKTOP_APPS: {
    name: 'Desktop Applications',
    icon: '💻',
    color: '#dc3545'
  },
  API_BACKEND: {
    name: 'API & Backend',
    icon: '⚡',
    color: '#fd7e14'
  }
};

// Technology stacks
export const TECHNOLOGIES = {
  // Frontend
  REACT: { name: 'React', type: 'frontend', color: '#61dafb' },
  VUE: { name: 'Vue.js', type: 'frontend', color: '#4fc08d' },
  ANGULAR: { name: 'Angular', type: 'frontend', color: '#dd0031' },
  SVELTE: { name: 'Svelte', type: 'frontend', color: '#ff3e00' },
  HTML_CSS_JS: { name: 'HTML/CSS/JS', type: 'frontend', color: '#f7df1e' },
  
  // Backend
  NODE_JS: { name: 'Node.js', type: 'backend', color: '#339933' },
  PYTHON: { name: 'Python', type: 'backend', color: '#3776ab' },
  JAVA: { name: 'Java', type: 'backend', color: '#007396' },
  CSHARP: { name: 'C#', type: 'backend', color: '#239120' },
  GO: { name: 'Go', type: 'backend', color: '#00add8' },
  RUST: { name: 'Rust', type: 'backend', color: '#000000' },
  
  // Mobile
  REACT_NATIVE: { name: 'React Native', type: 'mobile', color: '#61dafb' },
  FLUTTER: { name: 'Flutter', type: 'mobile', color: '#02569b' },
  SWIFT: { name: 'Swift', type: 'mobile', color: '#fa7343' },
  KOTLIN: { name: 'Kotlin', type: 'mobile', color: '#0095d5' },
  
  // Database
  MONGODB: { name: 'MongoDB', type: 'database', color: '#47a248' },
  POSTGRESQL: { name: 'PostgreSQL', type: 'database', color: '#336791' },
  MYSQL: { name: 'MySQL', type: 'database', color: '#4479a1' },
  REDIS: { name: 'Redis', type: 'database', color: '#dc382d' },
  
  // Tools & Other
  DOCKER: { name: 'Docker', type: 'tool', color: '#2496ed' },
  AWS: { name: 'AWS', type: 'cloud', color: '#ff9900' },
  AZURE: { name: 'Azure', type: 'cloud', color: '#0078d4' },
  GIT: { name: 'Git', type: 'tool', color: '#f05032' }
};

// Sample project data structure
export const sampleProjects = [
  {
    id: 'portfolio-website',
    title: 'Personal Portfolio Website',
    description: 'A modern, responsive portfolio website built with React and Vite. Features project showcases, smooth animations, and mobile-first design.',
    category: PROJECT_CATEGORIES.WEB_DEVELOPMENT,
    technologies: [TECHNOLOGIES.REACT, TECHNOLOGIES.HTML_CSS_JS, TECHNOLOGIES.NODE_JS],
    status: 'completed', // 'in-progress', 'completed', 'planned'
    featured: true,
    startDate: '2024-01-15',
    endDate: '2024-02-20',
    githubUrl: 'https://github.com/josenadales/portfolio',
    liveUrl: 'https://josenadales.dev',
    images: [
      '/projects/portfolio/hero.jpg',
      '/projects/portfolio/projects-page.jpg'
    ],
    highlights: [
      'Responsive design with mobile-first approach',
      'Fast loading with Vite bundler',
      'Smooth animations and transitions',
      'SEO optimized'
    ],
    challenges: [
      'Implementing smooth scroll animations',
      'Optimizing for multiple device sizes',
      'Creating an engaging user experience'
    ]
  },
  {
    id: 'task-manager-api',
    title: 'Task Management API',
    description: 'RESTful API for task management with user authentication, real-time notifications, and comprehensive testing.',
    category: PROJECT_CATEGORIES.API_BACKEND,
    technologies: [TECHNOLOGIES.NODE_JS, TECHNOLOGIES.MONGODB, TECHNOLOGIES.DOCKER],
    status: 'in-progress',
    featured: false,
    startDate: '2024-03-01',
    githubUrl: 'https://github.com/josenadales/task-api',
    highlights: [
      'JWT-based authentication',
      'Real-time WebSocket notifications',
      'Comprehensive API documentation',
      'Docker containerization'
    ],
    challenges: [
      'Designing scalable database schema',
      'Implementing real-time features',
      'Creating comprehensive test coverage'
    ]
  }
];

// Helper functions for working with project data
export const getProjectsByCategory = (category) => {
  return sampleProjects.filter(project => project.category === category);
};

export const getFeaturedProjects = () => {
  return sampleProjects.filter(project => project.featured);
};

export const getProjectsByTechnology = (technology) => {
  return sampleProjects.filter(project => 
    project.technologies.some(tech => tech.name === technology.name)
  );
};

export const getProjectsByStatus = (status) => {
  return sampleProjects.filter(project => project.status === status);
};