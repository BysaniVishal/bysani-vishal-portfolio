import React from 'react';
import { GraduationCap, Code2, Layers, Target } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="section scroll-animate">
      <div className="section-header">
        <span className="section-eyebrow">About</span>
        <h2 className="section-title">A bit about how I work</h2>
      </div>

      <div className="about-grid">
        <div className="about-intro">
          <p>
            I'm a Computer Science undergraduate at{' '}
            <strong>Sri Sivasubramaniya Nadar College of Engineering</strong>, currently working
            as an <strong>Associate Software Engineer Intern at Accenture</strong>, where I get
            hands-on with enterprise integrations on SAP SuccessFactors and SAP CPI.
          </p>
          <p>
            Outside of internship work, I spend most of my time building full-stack projects end
            to end — designing REST APIs, wiring up authentication, and shipping usable products
            with React, Node.js, and Spring Boot rather than just prototypes.
          </p>
          <p>
            I like problems that force me to think about structure: clean MVC architecture,
            sensible database design, and code that's easy to reason about six months later. I've
            solved 400+ DSA problems on LeetCode, which keeps that muscle sharp between projects.
          </p>

          <div className="about-highlights">
            <div className="about-highlight">
              <Code2 size={18} aria-hidden="true" />
              <span>Full-stack development with React, Node.js/Express, and Spring Boot</span>
            </div>
            <div className="about-highlight">
              <Layers size={18} aria-hidden="true" />
              <span>Comfortable across the stack — from REST API design to responsive UI</span>
            </div>
            <div className="about-highlight">
              <Target size={18} aria-hidden="true" />
              <span>Enterprise integration experience with SAP SuccessFactors &amp; SAP CPI</span>
            </div>
          </div>
        </div>

        <div className="card education-card">
          <div className="education-card-header">
            <GraduationCap size={26} aria-hidden="true" />
            <h3 style={{ margin: 0 }}>Education</h3>
          </div>
          <h3>Sri Sivasubramaniya Nadar College of Engineering</h3>
          <div className="details">B.E. Computer Science Engineering</div>
          <span className="gpa">CGPA: 8.201</span>
        </div>
      </div>
    </section>
  );
};

export default About;
