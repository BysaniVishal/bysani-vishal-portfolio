import React from 'react';
import { Mail, Phone, Code2 } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './icons/BrandIcons';

const Contact = () => {
  return (
    <section id="contact" className="section scroll-animate">
      <div className="card contact-card">
        <span className="section-eyebrow">Contact</span>
        <h2 className="section-title">Let's talk</h2>
        <p className="section-subtitle">
          I'm open to software engineering internships and full-stack opportunities. The fastest
          way to reach me is email.
        </p>

        <div className="contact-links">
          <a href="mailto:vishal2310425@ssn.edu.in" className="contact-link">
            <Mail size={18} aria-hidden="true" /> vishal2310425@ssn.edu.in
          </a>
          <a href="tel:+919000135260" className="contact-link">
            <Phone size={18} aria-hidden="true" /> 9000135260
          </a>
          <a
            href="https://linkedin.com/in/bysani-vishal"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-link"
          >
            <LinkedinIcon size={18} /> LinkedIn
          </a>
          <a
            href="https://github.com/BysaniVishal"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-link"
          >
            <GithubIcon size={18} /> GitHub
          </a>
          <a
            href="https://leetcode.com/u/UXOsJSUv4b/"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-link"
          >
            <Code2 size={18} aria-hidden="true" /> LeetCode
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
