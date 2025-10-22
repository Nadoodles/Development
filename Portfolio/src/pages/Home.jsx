import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <main className="home-main">
      <p className="home-welcome">Welcome to my portfolio! Explore my projects and get in touch.</p>
      <Link to="/projects" className="btn">View Projects</Link>
    </main>
  );
};

export default Home;