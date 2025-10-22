import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Projects from './pages/Projects';

function App() {
  return (
    <div className="app">
      <Header 
        title="Jose Nadales" 
        subtitle="Software Engineer" 
      />
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
      </Routes>
      
      <Footer />
    </div>
  );
}

export default App;