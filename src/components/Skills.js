import React from 'react';

const Skills = () => {
  return (
    <section id="skills" className="section scroll-animate">
      <h2>Technical Skills</h2>
      <div className="skills-grid">
        <div className="skill-category">
          <h3>Programming Languages</h3>
          <ul>
            <li>Java</li>
            <li>C</li>
            <li>Python</li>
            <li>C++</li>
            <li>JavaScript</li>
            <li>SQL</li>
          </ul>
        </div>

        <div className="skill-category">
          <h3>Data Science & Analytics</h3>
          <ul>
            <li>K-means clustering</li>
            <li>Regression</li>
            <li>Pandas</li>
            <li>Matplotlib</li>
            <li>Scikit-learn</li>
          </ul>
        </div>

        <div className="skill-category">
          <h3>Web Development</h3>
          <ul>
            <li>HTML</li>
            <li>CSS</li>
            <li>JavaScript</li>
            <li>React JS</li>
          </ul>
        </div>

        <div className="skill-category">
          <h3>Core CS Concepts</h3>
          <ul>
            <li>Data Structures & Algorithms</li>
            <li>DBMS</li>
            <li>OOPS</li>
            <li>Design & Analysis of Algorithms</li>
            <li>OS</li>
          </ul>
        </div>

        <div className="skill-category">
          <h3>Tools</h3>
          <ul>
            <li>Git</li>
            <li>GitHub</li>
            <li>Power Apps</li>
            <li>Figma</li>
            <li>Canva</li>
            <li>Microsoft Office</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Skills; 