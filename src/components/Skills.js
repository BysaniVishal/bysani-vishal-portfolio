import React from 'react';
import { Database } from 'lucide-react';
import SectionHead from './SectionHead';
import TechIcon from './icons/TechIcon';

const LANGUAGES = ['Java', 'Python', 'C', 'SQL'];

const CORE = [
  'Data Structures & Algorithms',
  'Object-Oriented Programming',
  'Operating Systems',
  'DBMS',
  'Computer Networks',
  'Computer Organization & Architecture',
  'System Design',
];

const FRAMEWORKS = [
  'Spring Boot',
  'React.js',
  'Node.js',
  'Express.js',
  'MongoDB',
  'Redis',
  'Socket.IO',
  'WebRTC',
  'Supabase',
  'SAP SuccessFactors',
  'SAP CPI',
  'SAP BTP',
];

const TOOLS = ['Git', 'GitHub', 'Postman', 'Vercel', 'Render', 'Figma', 'Canva'];

const IconGrid = ({ items }) => (
  <ul className="icon-grid">
    {items.map((item) => (
      <li key={item}>
        <TechIcon name={item.startsWith('SAP') ? 'SAP' : item} size={34} />
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

const Skills = () => {
  return (
    <section id="skills" className="band band-electric">
      <SectionHead number="02" label="Skills" title="Technical Skills">
        Technologies I use regularly, grouped by area.
      </SectionHead>

      <div className="skills-poster">
        <div className="skills-panel skills-languages rise">
          <h3>Languages</h3>
          <ul>
            {LANGUAGES.map((item) => (
              <li key={item}>
                {item}
                {item === 'SQL' ? <Database aria-hidden="true" /> : <TechIcon name={item} />}
              </li>
            ))}
          </ul>
        </div>

        <div className="skills-panel skills-frameworks rise">
          <h3>Frameworks &amp; Technologies</h3>
          <IconGrid items={FRAMEWORKS} />
        </div>

        <div className="skills-panel skills-core rise">
          <h3>Core CS</h3>
          <ul>
            {CORE.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="skills-panel skills-tools rise">
          <h3>Tools</h3>
          <IconGrid items={TOOLS} />
        </div>
      </div>

      {/* Moves only with the page, so there is nothing to pause */}
      <div className="type-strip" aria-hidden="true">
        <div className="type-strip-track">
          {[...FRAMEWORKS.slice(0, 9), ...LANGUAGES].map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
