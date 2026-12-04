import React from 'react';
import { ExternalLink } from 'lucide-react';
import { GithubIcon } from './icons/BrandIcons';
import SectionHead from './SectionHead';

const FEATURED_PROJECTS = [
  {
    name: 'Campus Ride Sharing Platform',
    image: '/assets/campus_rideshare.jpg',
    alt: 'Dashboard preview for the Campus Ride Sharing Platform',
    description:
      'A full-stack ride-sharing platform for campus commuters, with a built-in companion finder for hostel students.',
    highlights: [
      'Register, authenticate, create, search, and join rides in one place',
      '10+ RESTful API endpoints built with Express Router following MVC architecture',
      'JWT authentication, bcrypt password hashing, and Google Sign-In',
      'Reusable middleware for authentication and request handling',
      'Deployed on Vercel (frontend) and Render (backend) as a two-member team',
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    github: 'https://github.com/asfarbros/campus-rideshare',
    live: 'https://campus-rideshare-pied.vercel.app',
  },
  {
    name: 'SkillSwap — Peer-to-Peer Skill Exchange',
    image: '/assets/skillswap.jpg',
    alt: 'SkillSwap landing page with the headline "Learn what you want. Teach what you know."',
    description:
      'A full-stack platform where college students teach and learn skills through mutually beneficial swaps, with profiles, requests, sessions, and reviews.',
    highlights: [
      'Matching system that scores students on skills, proficiency, availability, learning preferences, and reputation',
      'Gemini-powered chatbot that spots what you want to learn, finds a match, and sends the swap request for you',
      'Live WebRTC video sessions with a Socket.IO whiteboard and chat',
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Redis'],
    github: 'https://github.com/BysaniVishal/SkillSwap',
    live: 'https://skill-swap-three-omega.vercel.app',
  },
  {
    name: 'CraveBite — Restaurant Website',
    image: '/assets/cravebite.jpg',
    zoom: 1.09, // crops the white frame in the screenshot
    alt: 'Menu and table booking preview for the CraveBite restaurant website',
    description:
      'A responsive restaurant platform for menu browsing, table reservations, and event hall bookings.',
    highlights: [
      'Secure user authentication with Stripe integration for payments',
      'EmailJS integration for automated booking confirmations and transactional emails',
      'RESTful backend services built with Express.js and MongoDB',
      'AI chatbot integrated to assist visitors with menu and booking questions',
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    github: 'https://github.com/BysaniVishal/crave_bite',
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

const MORE_PROJECTS = [
  {
    name: 'GlassBox AI',
    description:
      'An interpretable AI solution designed to detect and analyze bias in machine learning models used for hiring and lending, and to explain their predictions in plain terms. Our SAP HackFest 2025 submission reached the Top 200 of 4,000+ teams.',
    tech: ['Concept', 'Responsible AI'],
    github: 'https://github.com/BysaniVishal/GlassBox-AI',
  },
  {
    name: 'AI Resume & Interview Coach',
    description:
      'A RAG-based interview simulator that parses an uploaded resume, embeds it into ChromaDB, and generates fact-grounded questions with scored answer evaluation.',
    tech: ['Python', 'FastAPI', 'ChromaDB', 'React', 'LangChain'],
    github: 'https://github.com/BysaniVishal/ai-resume-interview-coach',
  },
  {
    name: 'Hand Gesture Analyser',
    description:
      'A real-time gesture recognizer that tracks 21 3D hand landmarks with MediaPipe and classifies 10 gestures using geometric rules, with live voice narration.',
    tech: ['Python', 'OpenCV', 'MediaPipe'],
    github: 'https://github.com/BysaniVishal/hand-gesture-analyser-open-cv',
  },
  {
    name: 'SmartTelAI — Plan Recommender',
    description:
      'A telecom plan recommendation engine using clustering on 1,000+ synthetic customer profiles, enhanced with Gemini GenAI for natural-language explanations.',
    tech: ['Python', 'Pandas', 'Scikit-learn', 'Gemini API'],
    github: 'https://github.com/BysaniVishal/Telecom-Personalized-Plan',
  },
  {
    name: 'Relationship Compatibility Tracker',
    description:
      'A compatibility predictor trained on a 1,000+ row dataset using K-means clustering and logistic regression, improving accuracy 20% through feature engineering.',
    tech: ['Python', 'Pandas', 'Scikit-learn'],
    github: 'https://github.com/BysaniVishal/Relationship-Compatibility-Tracker',
  },
  {
    name: 'IBM Stock Price Time Series Analysis',
    description:
      "Time series analysis of IBM's historical stock prices, decomposing trend and seasonality and forecasting future values with ARIMA and Facebook Prophet.",
    tech: ['Python', 'Statsmodels', 'Prophet', 'Pandas'],
    github: 'https://github.com/BysaniVishal/Time-Series-Analysis',
  },
  {
    name: 'Anemia Detection Using ML',
    description:
      'A supervised learning pipeline classifying patients as anemic or non-anemic from hemoglobin and related attributes, comparing Logistic Regression and Decision Trees.',
    tech: ['Python', 'Scikit-learn', 'Jupyter'],
    github: 'https://github.com/BysaniVishal/Anemia-Detection',
  },
  {
    name: 'Budget Finance Tracker',
    description:
      'A desktop personal finance app for tracking transactions, budgets, tax, and debt, built with a Swing GUI and file-based persistence following OOP principles.',
    tech: ['Java', 'Swing', 'File Handling'],
    github: 'https://github.com/BysaniVishal/Budget-Finance-Tracker',
  },
  {
    name: 'Railway Ticket Booking System',
    description:
      "A console-based railway booking system with seat, food, and porter selection, using Zeller's Congruence for dates and Dijkstra's algorithm for route suggestions.",
    tech: ['C', "Dijkstra's Algorithm"],
    github: 'https://github.com/BysaniVishal/Railway-Reservation-System',
  },
  {
    name: 'Spotify Clone — Telugu Music Player',
    description:
      'A vanilla JS music player with a Telugu playlist, dynamic UI updates, and automatic track progression — built without any frontend framework.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/BysaniVishal/Spotify-Clone',
  },
  {
    name: 'Clima — Weather App',
    description:
      "A Flutter weather app that fetches current conditions for the user's location or any searched city via the OpenWeatherMap API.",
    tech: ['Flutter', 'Dart', 'OpenWeatherMap API'],
    github: 'https://github.com/BysaniVishal/Clima',
  },
  {
    name: 'Student Database System',
    description:
      'A C program for managing student records — storing, searching, and updating academic data through a file-backed database.',
    tech: ['C'],
    github: 'https://github.com/asfarbros/StudentDatabaseSystem',
  },
  {
    name: 'MCP Web Scraper',
    description: 'A web scraping tool exposed as an MCP (Model Context Protocol) server.',
    tech: ['TypeScript', 'MCP'],
    github: 'https://github.com/asfarbros/mcp-web-scraper',
  },
];

// Each featured project gets its own ground and composition.
const BANDS = [
  { ground: 'band-royal', layout: 'case-lead', projects: FEATURED_PROJECTS.slice(0, 1) },
  { ground: 'band-ice', layout: 'case-left', projects: FEATURED_PROJECTS.slice(1, 2) },
  { ground: 'band-cobalt', layout: 'case-right', projects: FEATURED_PROJECTS.slice(2, 3) },
  { ground: 'band-powder', layout: 'case-pair', projects: FEATURED_PROJECTS.slice(3) },
];

const Tech = ({ items }) => (
  <ul className="tech">
    {items.map((item) => (
      <li key={item}>{item}</li>
    ))}
  </ul>
);

const CaseStudy = ({ project }) => (
  <article className="case">
    <h3 className="case-title reveal-lines">{project.name}</h3>
    <div className="case-media">
      <div className="case-shot">
        <img
          src={project.image}
          alt={project.alt}
          loading="lazy"
          width="1376"
          height="768"
          style={project.zoom && { transform: `scale(${project.zoom})` }}
        />
        <span className="case-cover" aria-hidden="true" />
      </div>
    </div>
    <div className="case-body rise">
      <p className="case-desc">{project.description}</p>
      <ul className="case-points">
        {project.highlights.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
      <Tech items={project.tech} />
      {(project.github || project.live) && (
        <div className="case-links">
          {project.live && (
            <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn btn-solid magnetic">
              <ExternalLink size={17} aria-hidden="true" /> Live Demo
            </a>
          )}
          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-line magnetic">
              <GithubIcon size={17} /> Code
            </a>
          )}
        </div>
      )}
    </div>
  </article>
);

const Projects = () => {
  return (
    <section id="projects">
      {BANDS.map((band, i) => (
        <div className={`band ${band.ground}`} key={band.ground}>
          {i === 0 && (
            <SectionHead number="04" label="Projects" title="Things I've built">
              Full-stack projects built end to end — from database schema to deployed UI.
            </SectionHead>
          )}
          <div className={band.layout}>
            {band.projects.map((project) => (
              <CaseStudy project={project} key={project.name} />
            ))}
          </div>
        </div>
      ))}

      <div className="band band-ice">
        <header className="index-head">
          <h3 className="reveal-lines">More Projects</h3>
          <p className="rise">Additional projects from my GitHub, spanning ML, tooling, and coursework.</p>
        </header>
        <ul className="index">
          {MORE_PROJECTS.map((project) => (
            <li className="index-row" key={project.name}>
              <h4>{project.name}</h4>
              <p>{project.description}</p>
              <Tech items={project.tech} />
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Code for ${project.name} on GitHub`}
              >
                <GithubIcon size={18} /> Code
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Projects;
