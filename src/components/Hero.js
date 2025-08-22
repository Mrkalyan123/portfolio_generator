import React from 'react';
import './Hero.css';

const Hero = ({ name, title, about }) => {
  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1>Hello, I'm <span className="highlight">{name || "John Doe"}</span></h1>
            <h2>{title || "Full Stack Developer"}</h2>
            <p>{about || "Passionate developer with expertise in React, Node.js, and modern web technologies."}</p>
            <div className="hero-buttons">
              <a href="#contact" className="btn">Get In Touch</a>
              <a href="#projects" className="btn btn-outline">View Projects</a>
            </div>
          </div>
          <div className="hero-image">
            <div className="image-placeholder">
              <span>Your Photo</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;