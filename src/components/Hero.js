import React from 'react';
import { Mail, Code2, ArrowRight, FileText, ChevronDown } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './icons/BrandIcons';

const Hero = () => {
  return (
    <section id="hero" className="hero">
      <div className="hero-bg" aria-hidden="true">
        <span className="hero-orb hero-orb--one" />
        <span className="hero-orb hero-orb--two" />
      </div>

      <div className="hero-content">
        <div className="hero-photo-wrap">
          <img src="/assets/profile.jpg" alt="Portrait of Bysani Vishal" className="profile-photo" />
        </div>

        <span className="hero-eyebrow">
          <span className="dot" aria-hidden="true" />
          Open to Software Engineering Internships
        </span>

        <h1>
          Hi, I'm <span className="gradient-text">Bysani Vishal</span>
        </h1>
        <p className="subtitle">Computer Science Undergraduate &amp; Software Engineer</p>
        <p className="description">
          I build full-stack web applications and enterprise integrations — currently an
          Associate Software Engineer Intern at Accenture, working across React, Node.js,
          Spring Boot, and SAP integration platforms.
        </p>

        <div className="cta-buttons">
          <a href="#projects" className="btn btn-primary">
            View Projects <ArrowRight size={18} aria-hidden="true" />
          </a>
          <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
            <FileText size={18} aria-hidden="true" /> View Resume
          </a>
          <a href="#contact" className="btn btn-secondary">
            Get In Touch
          </a>
        </div>

        <div className="hero-socials">
          <a
            href="mailto:vishal2310425@ssn.edu.in"
            className="social-icon"
            aria-label="Email Bysani Vishal"
          >
            <Mail size={20} />
          </a>
          <a
            href="https://github.com/BysaniVishal"
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon"
            aria-label="Bysani Vishal on GitHub"
          >
            <GithubIcon size={20} />
          </a>
          <a
            href="https://linkedin.com/in/bysani-vishal"
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon"
            aria-label="Bysani Vishal on LinkedIn"
          >
            <LinkedinIcon size={20} />
          </a>
          <a
            href="https://leetcode.com/u/UXOsJSUv4b/"
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon"
            aria-label="Bysani Vishal on LeetCode"
          >
            <Code2 size={20} />
          </a>
        </div>
      </div>

      <a href="#about" className="scroll-cue" aria-label="Scroll to About section">
        <ChevronDown size={26} />
      </a>
    </section>
  );
};

export default Hero;
