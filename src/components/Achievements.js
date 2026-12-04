import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import SectionHead from './SectionHead';

const ACHIEVEMENTS = [
  {
    before: 'Top',
    figure: '200',
    title: 'SAP HackFest 2025 National Finalist — GlassBox AI',
    description:
      'Ranked in the Top 200 out of 4,000+ teams after clearing the Regional and State Hub rounds, with an interpretable AI solution designed to detect bias in machine learning models and explain their predictions.',
  },
  {
    figure: '1st',
    after: 'place',
    title: 'Datathon 2025 — Winner',
    description: 'First place for a project on Sustainable VLAN Traffic Management.',
  },
  {
    before: 'Top',
    figure: '45',
    title: 'Smart India Hackathon 2025 — MindScape',
    description:
      'Ranked in the Top 45 out of 170+ teams in the internal round, with an AI-powered well-being platform that tracks mood trends and flags early signs of distress.',
  },
  {
    figure: 'IIT',
    after: 'Madras',
    title: 'INMS Conference — IIT Madras',
    description: 'Co-presented research involving Bayesian Networks and Q-Learning.',
  },
];

const PROFILES = [
  {
    href: 'https://leetcode.com/u/UXOsJSUv4b/',
    name: '400+',
    label: 'DSA problems solved on LeetCode, from trees and graphs to dynamic programming',
  },
  { href: 'https://github.com/BysaniVishal', name: 'GitHub', label: 'Explore my repositories' },
];

const Achievements = () => {
  return (
    <section id="achievements" className="band band-sky">
      <SectionHead number="05" label="Achievements" title="Achievements & Coding Profile" />

      <ul className="feats">
        {ACHIEVEMENTS.map((item) => (
          <li className="feat" key={item.title}>
            <p className="feat-figure rise" aria-hidden="true">
              {item.before && <small>{item.before}</small>}
              <span className="dotted">{item.figure}</span>
              {item.after && <small>{item.after}</small>}
            </p>
            <div className="rise">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          </li>
        ))}
      </ul>

      <div className="profiles">
        {PROFILES.map((item) => (
          <a href={item.href} target="_blank" rel="noopener noreferrer" className="profile rise" key={item.name}>
            <strong>{item.name}</strong>
            <span>{item.label}</span>
            <ArrowUpRight aria-hidden="true" />
          </a>
        ))}
      </div>
    </section>
  );
};

export default Achievements;
