import React, { useState, useEffect, useCallback } from 'react';
import './styles/global.css';

import Navbar     from './components/Navbar';
import Hero       from './components/Hero';
import Stats      from './components/Stats';
import About      from './components/About';
import Services   from './components/Services';
import Contact    from './components/Contact';
import Footer     from './components/Footer';
import Toast      from './components/Toast';
import ScrollTop  from './components/ScrollTop';

const SECTIONS = ['home', 'about', 'services', 'contact'];

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [toastVisible,  setToastVisible]  = useState(false);

  /* ── Active section tracker ── */
  useEffect(() => {
    const onScroll = () => {
      const scrollY = window.scrollY + 100;
      SECTIONS.forEach(id => {
        const el = document.getElementById(id);
        if (el && scrollY >= el.offsetTop && scrollY < el.offsetTop + el.offsetHeight) {
          setActiveSection(id);
        }
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* ── Toast handler ── */
  const showToast = useCallback(() => {
    setToastVisible(true);
    setTimeout(() => setToastVisible(false), 4000);
  }, []);

  return (
    <>
      {/* Background layers */}
      <div className="ambient" aria-hidden="true">
        <div className="ambient__blob ambient__blob--1" />
        <div className="ambient__blob ambient__blob--2" />
        <div className="ambient__blob ambient__blob--3" />
      </div>
      <div className="grid-overlay" aria-hidden="true" />

      {/* App shell */}
      <Navbar    activeSection={activeSection} />
      <main>
        <Hero />
        <Stats />
        <About />
        <Services />
        <Contact onToast={showToast} />
      </main>
      <Footer />

      {/* Floating UI */}
      <ScrollTop />
      <Toast show={toastVisible} />
    </>
  );
}
