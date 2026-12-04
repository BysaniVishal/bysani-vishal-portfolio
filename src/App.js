import React, { useRef } from 'react';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';
import useScrollMotion from './hooks/useScrollMotion';

function App() {
  const rootRef = useRef(null);
  useScrollMotion(rootRef);

  return (
    <div className="App" ref={rootRef}>
      <a href="#main" className="skip-link">
        Skip to main content
      </a>
      <Loader />
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
