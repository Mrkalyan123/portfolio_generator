import React, { useState } from 'react';
import './App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import PortfolioGenerator from './components/PortfolioGenerator';

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [portfolioData, setPortfolioData] = useState({
    name: "John Doe",
    title: "Full Stack Developer",
    about: "Passionate developer with expertise in React, Node.js, and modern web technologies.",
    skills: ["JavaScript", "React", "Node.js", "CSS", "HTML"],
    projects: [
      {
        title: "E-commerce Platform",
        description: "A full-stack e-commerce solution with React and Node.js",
        technologies: ["React", "Node.js", "MongoDB"],
        link: "#"
      },
      {
        title: "Task Management App",
        description: "A productivity app for managing daily tasks",
        technologies: ["React", "Firebase", "Material UI"],
        link: "#"
      }
    ],
    contact: {
      email: "john.doe@example.com",
      phone: "+1 (555) 123-4567",
      location: "San Francisco, CA"
    },
    social: {
      github: "https://github.com",
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com"
    }
  });

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const updatePortfolioData = (newData) => {
    setPortfolioData({...portfolioData, ...newData});
  };

  return (
    <div className={`App ${darkMode ? 'dark-mode' : ''}`}>
      <PortfolioGenerator 
        portfolioData={portfolioData} 
        updatePortfolioData={updatePortfolioData}
      />
      <Header 
        darkMode={darkMode} 
        toggleDarkMode={toggleDarkMode} 
        name={portfolioData.name}
      />
      <Hero 
        name={portfolioData.name} 
        title={portfolioData.title} 
        about={portfolioData.about}
      />
      <Skills skills={portfolioData.skills} />
      <Projects projects={portfolioData.projects} />
      <Contact 
        email={portfolioData.contact.email} 
        phone={portfolioData.contact.phone} 
        location={portfolioData.contact.location}
        social={portfolioData.social}
      />
      <Footer />
    </div>
  );
}

export default App;