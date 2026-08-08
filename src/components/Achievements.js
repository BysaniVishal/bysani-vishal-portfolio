import React from 'react';
import { Trophy, Award, Users, BookOpen, Code2 } from 'lucide-react';
import { GithubIcon } from './icons/BrandIcons';

const ACHIEVEMENTS = [
  {
    icon: Trophy,
    title: 'SAP HackFest 2025 — National Finalist',
    description: 'Ranked in the Top 200 out of 4,000+ teams after clearing the Regional and State Hub rounds.',
  },
  {
    icon: Award,
    title: 'Datathon 2025 — Winner',
    description: 'First place for a project on Sustainable VLAN Traffic Management.',
  },
  {
    icon: Users,
    title: 'Smart India Hackathon 2025',
    description: 'Advanced to the Top 45 teams out of 170+ in the internal round.',
  },
  {
    icon: BookOpen,
    title: 'INMS Conference — IIT Madras',
    description: 'Co-presented research involving Bayesian Networks and Q-Learning.',
  },
];

const Achievements = () => {
  return (
    <section id="achievements" className="section section-alt scroll-animate">
      <div className="section-header">
        <span className="section-eyebrow">Achievements</span>
        <h2 className="section-title">Achievements &amp; Coding Profile</h2>
      </div>

      <div className="achievements-layout stagger-grid scroll-animate">
        {ACHIEVEMENTS.map((item) => {
          const Icon = item.icon;
          return (
            <div className="card achievement-card" key={item.title}>
              <div className="achievement-icon">
                <Icon size={22} aria-hidden="true" />
              </div>
              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="coding-profiles">
        <a
          href="https://leetcode.com/u/UXOsJSUv4b/"
          target="_blank"
          rel="noopener noreferrer"
          className="card profile-stat-card"
        >
          <Code2 size={26} aria-hidden="true" />
          <div className="profile-stat-value">400+</div>
          <div className="profile-stat-label">DSA problems solved on LeetCode</div>
        </a>
        <a
          href="https://github.com/BysaniVishal"
          target="_blank"
          rel="noopener noreferrer"
          className="card profile-stat-card"
        >
          <GithubIcon size={26} />
          <div className="profile-stat-value">GitHub</div>
          <div className="profile-stat-label">Explore my repositories</div>
        </a>
      </div>
    </section>
  );
};

export default Achievements;
