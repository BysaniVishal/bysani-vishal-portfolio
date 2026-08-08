import React from 'react';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-inner">
        <span className="footer-copy">© {year} Bysani Vishal. Built with React.</span>
        <div className="footer-links">
          <a href="#hero">Top</a>
          <a href="https://github.com/BysaniVishal" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
            Resume
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
