import React, { useState, useEffect } from 'react';
import Lenis from 'lenis';

import Back from './components/BackgroundCanvas';
import Navbar from './components/Navbar';

import Home from './components/HomeSection';
import About from './components/AboutSection';
import Education from './components/EducationSection';
import Experince from './components/ExperienceSection';
import Project from './components/ProjectsSection';
import Contact from './components/ContactSection';

export default function App() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => { 
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 2,
    });
 
    lenis.on('scroll', (e) => { 
      setScrollProgress(e.progress);
    });
 
    let animationFrameId;
    function raf(time) {
      lenis.raf(time);
      animationFrameId = requestAnimationFrame(raf);
    }

    animationFrameId = requestAnimationFrame(raf);
 
    return () => {
      cancelAnimationFrame(animationFrameId);
      lenis.destroy();
    };
  }, []);

  return (
    <>
      <Navbar />
      <Back scrollProgress={scrollProgress} />
      <Home />
      <About />
      <Education />
      <Experince />
      <Project />
      <Contact />
    </>
  );
}