import React from 'react';
import { Terminal, Cpu, Boxes, Wrench } from 'lucide-react';

const SKILL_GROUPS = [
  {
    title: 'Languages',
    icon: Terminal,
    items: ['Java', 'Python', 'C', 'SQL'],
  },
  {
    title: 'Core CS',
    icon: Cpu,
    items: [
      'Data Structures & Algorithms',
      'Object-Oriented Programming',
      'Operating Systems',
      'DBMS',
      'Computer Networks',
      'Computer Organization & Architecture',
      'System Design',
    ],
  },
  {
    title: 'Frameworks & Technologies',
    icon: Boxes,
    items: [
      'Spring Boot',
      'React.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Supabase',
      'SAP SuccessFactors',
      'SAP CPI',
    ],
  },
  {
    title: 'Tools',
    icon: Wrench,
    items: ['Git', 'GitHub', 'Postman', 'Figma', 'Canva'],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="section section-alt scroll-animate">
      <div className="section-header">
        <span className="section-eyebrow">Skills</span>
        <h2 className="section-title">Technical Skills</h2>
        <p className="section-subtitle">Technologies I use regularly, grouped by area.</p>
      </div>

      <div className="skills-grid stagger-grid scroll-animate">
        {SKILL_GROUPS.map((group) => {
          const Icon = group.icon;
          return (
            <div className="card skill-card" key={group.title}>
              <div className="skill-card-header">
                <Icon size={22} aria-hidden="true" />
                <h3>{group.title}</h3>
              </div>
              <div className="skill-tags">
                {group.items.map((item) => (
                  <span className="tag" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Skills;
