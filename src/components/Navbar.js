import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Menu, X, FileText } from 'lucide-react';

export const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState('hero');
  const linksRef = useRef(null);
  const dotRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    );
    ['hero', ...NAV_LINKS.map((link) => link.id)].forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  // Slide the dot under the active link, and keep it there when fonts or sizes change.
  useLayoutEffect(() => {
    const place = () => {
      const link = linksRef.current.querySelector('.active');
      if (link) dotRef.current.style.transform = `translateX(${link.offsetLeft + link.offsetWidth / 2}px)`;
      dotRef.current.style.opacity = link ? 1 : 0;
    };
    place();
    const observer = new ResizeObserver(place);
    observer.observe(linksRef.current);
    return () => observer.disconnect();
  }, [activeId]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false);
    const desktop = window.matchMedia('(min-width: 901px)');
    const onDesktop = () => setMenuOpen(false);
    document.documentElement.classList.add('menu-open');
    window.addEventListener('keydown', onKey);
    desktop.addEventListener('change', onDesktop);
    return () => {
      document.documentElement.classList.remove('menu-open');
      window.removeEventListener('keydown', onKey);
      desktop.removeEventListener('change', onDesktop);
    };
  }, [menuOpen]);

  // Scrolling itself is handled by the browser or by useScrollMotion.
  const closeMenu = () => setMenuOpen(false);

  const renderLinks = () =>
    NAV_LINKS.map((link) => (
      <a
        key={link.id}
        href={`#${link.id}`}
        className={activeId === link.id ? 'active' : ''}
        aria-current={activeId === link.id ? 'true' : undefined}
        onClick={closeMenu}
      >
        {link.label}
      </a>
    ));

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}${menuOpen ? ' open' : ''}`} aria-label="Main">
      <div id="mobile-menu" className="nav-menu" data-lenis-prevent>
        {renderLinks()}
      </div>

      <div className="nav-bar">
        <a href="#hero" className="nav-logo" onClick={closeMenu} aria-label="BV, back to top">
          BV
        </a>

        <div className="nav-links" ref={linksRef}>
          {renderLinks()}
          <span className="nav-dot" ref={dotRef} aria-hidden="true" />
        </div>

        <div className="nav-actions">
          <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="nav-resume">
            <FileText size={16} aria-hidden="true" />
            Resume
          </a>
          <button
            type="button"
            className="nav-toggle"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
        <div className="scroll-progress" aria-hidden="true" />
      </div>
    </nav>
  );
};

export default Navbar;
