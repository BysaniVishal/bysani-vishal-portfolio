import React from 'react';
import { ArrowUp } from 'lucide-react';
import { NAV_LINKS } from './Navbar';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <p className="footer-mark" aria-hidden="true">
        <span className="dotted">BV</span>
      </p>
      <nav className="footer-nav" aria-label="Footer">
        {NAV_LINKS.map((link) => (
          <a href={`#${link.id}`} key={link.id}>
            {link.label}
          </a>
        ))}
        <a href="https://github.com/BysaniVishal" target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
        <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
          Resume
        </a>
      </nav>
      <div className="footer-end">
        <span>© {year} Bysani Vishal. Built with React.</span>
        <a href="#hero">
          Top <ArrowUp size={16} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
};

export default Footer;
