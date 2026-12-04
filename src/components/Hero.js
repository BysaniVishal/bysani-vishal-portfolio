import React from 'react';
import { Mail, Code2, ArrowRight, FileText, ChevronDown } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './icons/BrandIcons';
import HalftoneField from './HalftoneField';
import HalftonePortrait from './HalftonePortrait';

const Hero = () => {
  return (
    <section id="hero" className="hero">
      <HalftoneField quiet={[0.54, 0.46, 0.52, 0.66]} />

      <div className="hero-content">
        <h1>
          <span className="hero-hi">Hi, I'm</span>{' '}
          <span className="hero-name">
            <span className="hero-word">
              <span>Bysani</span>
            </span>{' '}
            <span className="hero-word">
              <span>Vishal</span>
            </span>
          </span>
        </h1>
        <div className="hero-intro">
          <p className="hero-role">Computer Science Undergraduate &amp; Software Engineer</p>
          <p className="hero-text">
            I build full-stack web applications and enterprise integrations. I've interned as an
            Associate Software Engineer at Accenture, and I work across React, Node.js, Spring
            Boot, and SAP integration platforms.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-solid magnetic">
              View Projects <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="btn btn-line magnetic">
              <FileText size={18} aria-hidden="true" /> View Resume
            </a>
            <a href="#contact" className="btn btn-line magnetic">
              Get In Touch
            </a>
          </div>

          <div className="hero-socials">
            <a href="mailto:bysanivishal1005@gmail.com" className="social" aria-label="Email Bysani Vishal">
              <Mail size={20} />
            </a>
            <a
              href="https://github.com/BysaniVishal"
              target="_blank"
              rel="noopener noreferrer"
              className="social"
              aria-label="Bysani Vishal on GitHub"
            >
              <GithubIcon size={20} />
            </a>
            <a
              href="https://linkedin.com/in/bysani-vishal"
              target="_blank"
              rel="noopener noreferrer"
              className="social"
              aria-label="Bysani Vishal on LinkedIn"
            >
              <LinkedinIcon size={20} />
            </a>
            <a
              href="https://leetcode.com/u/UXOsJSUv4b/"
              target="_blank"
              rel="noopener noreferrer"
              className="social"
              aria-label="Bysani Vishal on LeetCode"
            >
              <Code2 size={20} />
            </a>
          </div>
        </div>
      </div>

      <div className="hero-portrait">
        <HalftonePortrait />
      </div>

      <a href="#about" className="scroll-cue" aria-label="Scroll to About section">
        <ChevronDown size={26} />
      </a>
    </section>
  );
};

export default Hero;
