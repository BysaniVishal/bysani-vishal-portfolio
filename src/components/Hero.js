import React from 'react';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1 className="floating">Bysani Vishal</h1>
        <p className="subtitle">Computer Science Engineering Student</p>
        <p className="description">
          Passionate about Data Science, Machine Learning, and Web Development. 
          Building innovative solutions with cutting-edge technologies.
        </p>
        <div className="cta-buttons">
          <a href="#projects" className="cta-btn primary">View My Work</a>
          <a href="#contact" className="cta-btn secondary">Get In Touch</a>
        </div>
        <div className="contact-info">
          <a href="mailto:vishal2310425@ssn.edu.in" className="contact-item">
            <i className="fas fa-envelope"></i>
            <span>vishal2310425@ssn.edu.in</span>
          </a>
          <a href="tel:9000135260" className="contact-item">
            <i className="fas fa-phone"></i>
            <span>9000135260</span>
          </a>
          <a href="https://linkedin.com/in/bysani-vishal" target="_blank" rel="noopener noreferrer" className="contact-item">
            <i className="fab fa-linkedin"></i>
            <span>LinkedIn</span>
          </a>
          <a href="https://github.com/bysani-vishal" target="_blank" rel="noopener noreferrer" className="contact-item">
            <i className="fab fa-github"></i>
            <span>GitHub</span>
          </a>
          <a href="https://leetcode.com/u/UXOsJSUv4b/" target="_blank" rel="noopener noreferrer" className="contact-item">
            <i className="fas fa-code"></i>
            <span>LeetCode</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero; 