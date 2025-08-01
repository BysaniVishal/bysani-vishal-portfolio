import React from 'react';

const Navbar = () => {
  const handleNavClick = (e, targetId) => {
    e.preventDefault();
    const target = document.querySelector(targetId);
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-logo">BV</div>
        <div className="nav-links">
          <a href="#about" onClick={(e) => handleNavClick(e, '#about')}>About</a>
          <a href="#experience" onClick={(e) => handleNavClick(e, '#experience')}>Experience</a>
          <a href="#skills" onClick={(e) => handleNavClick(e, '#skills')}>Skills</a>
          <a href="#projects" onClick={(e) => handleNavClick(e, '#projects')}>Projects</a>
          <a href="#achievements" onClick={(e) => handleNavClick(e, '#achievements')}>Achievements</a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar; 