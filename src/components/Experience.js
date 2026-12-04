import React from 'react';
import SectionHead from './SectionHead';
import TechIcon from './icons/TechIcon';

const WORK = [
  {
    area: 'SAP platforms',
    text: 'Gained hands-on experience with SAP SuccessFactors, SAP CPI (Integration Suite), and SAP BTP while working on enterprise HR workflows, API integrations, monitoring, and troubleshooting.',
  },
  {
    area: 'Python integration',
    text: 'Assisted in enhancing Python code for an UPSERT Work Schedule integration by correcting JSON payloads, authentication flow, and update/insert logic for SAP SuccessFactors APIs.',
  },
  {
    area: 'API debugging',
    text: 'Debugged enterprise integration issues by identifying API failures, correcting endpoint URLs, improving error handling, and resolving function invocation issues to ensure successful API execution.',
  },
];

const STACK = ['SAP SuccessFactors', 'SAP CPI', 'SAP BTP', 'Python', 'REST APIs'];

const Experience = () => {
  return (
    <section id="experience" className="band band-powder">
      <SectionHead number="03" label="Experience" title="Where I've worked" />

      <article className="job">
        <header className="job-head rise">
          <h3>
            <TechIcon name="Accenture" /> Accenture
          </h3>
          <p>Associate Software Engineer Intern</p>
        </header>

        <div className="timeline">
          <span className="timeline-line" aria-hidden="true" />
          <ul>
            {WORK.map((item) => (
              <li key={item.area}>
                <span className="timeline-dot" aria-hidden="true" />
                <h4 className="rise">{item.area}</h4>
                <p className="rise">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>

        <ul className="tech rise">
          {STACK.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </article>
    </section>
  );
};

export default Experience;
