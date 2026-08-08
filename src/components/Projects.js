import React from 'react';
import { ExternalLink } from 'lucide-react';
import { GithubIcon } from './icons/BrandIcons';

const PROJECTS = [
  {
    name: 'Campus Ride Sharing Platform',
    image: '/assets/campus_rideshare.jpg',
    alt: 'Dashboard preview for the Campus Ride Sharing Platform',
    description:
      'A full-stack ride-sharing platform for campus commuters, with a built-in companion finder for hostel students.',
    highlights: [
      'Register, authenticate, create, search, and join rides in real time',
      '10+ RESTful API endpoints built with Express Router following MVC architecture',
      'JWT authentication, bcrypt password hashing, and Google Sign-In',
      'Deployed on Vercel (frontend) and Render (backend) as a two-member team',
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    github: 'https://github.com/asfarbros/campus-rideshare',
    live: 'https://campus-rideshare-pied.vercel.app',
  },
  {
    name: 'CraveBite — Restaurant Website',
    image: '/assets/cravebite.jpg',
    alt: 'Menu and table booking preview for the CraveBite restaurant website',
    description:
      'A responsive restaurant management platform for menu browsing, table reservations, and event hall bookings.',
    highlights: [
      'Secure user authentication with Stripe integration for payments',
      'EmailJS integration for automated booking confirmations',
      'Backend services built with Express.js and MongoDB',
      'AI chatbot integrated to assist visitors with menu and booking questions',
    ],
    tech: ['HTML', 'CSS', 'JavaScript', 'Express.js', 'MongoDB'],
    github: 'https://github.com/BysaniVishal/CraveBite',
    live: 'https://crave-bite-seven.vercel.app',
  },
  {
    name: 'MindScape — Mental Well-being Platform',
    image: '/assets/mindscape.jpg',
    alt: 'Mood analytics dashboard preview for the MindScape platform',
    description:
      'A privacy-focused mental well-being platform for students, combining an AI chatbot with mood analytics and personalized dashboards.',
    highlights: [
      'Secure user authentication with Supabase for real-time data storage and profile management',
      'Mood analytics and personalized dashboards for tracking emotional well-being',
      'Hybrid support model pairing AI assistance with human intervention for early distress detection',
    ],
    tech: ['React', 'Supabase'],
    github: null,
    live: null,
  },
  {
    name: 'Lost and Found Application',
    image: '/assets/lost_found.jpg',
    alt: 'Report tracking preview for the Lost and Found application',
    description:
      'A full-stack Lost & Found platform that lets campus users report, search, and claim lost items.',
    highlights: [
      'REST APIs following MVC architecture connecting the Vue.js frontend to a Spring Boot backend',
      'Supabase-backed data storage for reported and claimed items',
    ],
    tech: ['Spring Boot', 'Vue.js', 'Supabase'],
    github: 'https://github.com/asfarbros/post-found',
    live: 'https://post-found.vercel.app',
  },
];

const Projects = () => {
  return (
    <section id="projects" className="section scroll-animate">
      <div className="section-header">
        <span className="section-eyebrow">Projects</span>
        <h2 className="section-title">Things I've built</h2>
        <p className="section-subtitle">
          Full-stack projects built end to end — from database schema to deployed UI.
        </p>
      </div>

      <div className="projects-grid stagger-grid scroll-animate">
        {PROJECTS.map((project) => (
          <div className="project-card" key={project.name}>
            <div className="project-media">
              <img src={project.image} alt={project.alt} loading="lazy" />
            </div>
            <div className="project-body">
              <h3 className="project-title">{project.name}</h3>
              <p className="project-desc">{project.description}</p>
              <ul className="project-highlights">
                {project.highlights.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <div className="project-tags">
                {project.tech.map((t) => (
                  <span className="tag" key={t}>
                    {t}
                  </span>
                ))}
              </div>
              {(project.github || project.live) && (
                <div className="project-links">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary btn-sm"
                    >
                      <GithubIcon size={16} /> Code
                    </a>
                  )}
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary btn-sm"
                    >
                      <ExternalLink size={16} aria-hidden="true" /> Live Demo
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
