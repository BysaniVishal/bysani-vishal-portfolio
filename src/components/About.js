import React from 'react';
import SectionHead from './SectionHead';

const HIGHLIGHTS = [
  'Full-stack development with React, Node.js/Express, and Spring Boot',
  'Comfortable across the stack — from REST API design to responsive UI',
  'Enterprise integration experience with SAP SuccessFactors & SAP CPI',
];

const About = () => {
  return (
    <section id="about" className="band band-ice">
      <SectionHead number="01" label="About" title="A bit about how I work" />

      <p className="about-lead reveal-words">
        I'm a Computer Science undergraduate at{' '}
        <strong>Sri Sivasubramaniya Nadar College of Engineering</strong>. I interned as an{' '}
        <strong>Associate Software Engineer at Accenture</strong>, where I got hands-on with
        enterprise integrations on SAP SuccessFactors and SAP CPI.
      </p>

      <div className="about-columns">
        <div className="about-education rise">
          <h3>Education</h3>
          <p className="about-gpa">
            <span className="dotted">8.201</span>
            <span>CGPA</span>
          </p>
          <p className="about-school">Sri Sivasubramaniya Nadar College of Engineering</p>
          <p>B.E. Computer Science Engineering</p>
        </div>

        <div className="about-text">
          <p className="rise">
            Outside of internship work, I spend most of my time building full-stack projects end
            to end — designing REST APIs, wiring up authentication, and shipping usable products
            with React, Node.js, and Spring Boot rather than just prototypes. The latest is{' '}
            <strong>SkillSwap</strong>, a peer-to-peer learning platform with live video sessions,
            a shared whiteboard, and an AI assistant that can arrange a swap for you.
          </p>
          <p className="rise">
            I like problems that force me to think about structure: clean MVC architecture,
            sensible database design, and code that's easy to reason about six months later. I've
            solved 400+ DSA problems on LeetCode, which keeps that muscle sharp between projects.
          </p>
          <ul className="about-highlights">
            {HIGHLIGHTS.map((item) => (
              <li className="rise" key={item}>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default About;
