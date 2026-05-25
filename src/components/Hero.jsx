import React from 'react';
import './Hero.css';


export default function Hero() {
  const scrollTo = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 68, behavior: 'smooth' });
  };

  return (
    <section id="home" className="hero">
      <div className="container hero__container">
        <div className="hero__content">
          {/* Badge */}
          <div className="hero__badge">
            <div className="hero__badge-dot" />
            Available for freelance projects · 2026

          </div>

          {/* Heading */}
          <h1 className="hero__heading">
            Building the<br />
            <span className="gradient-text">digital future</span><br />
            one line at a time.
          </h1>

          {/* Subheading */}
          <p className="hero__sub">
            Full-stack web developer crafting high-performance, visually stunning
            digital experiences that push the boundaries of what's possible on the web.
          </p>

          {/* CTAs */}
          <div className="hero__cta">
            <a href="#services" className="btn btn--primary" onClick={e => scrollTo(e, '#services')}>
              Explore My Work ↗
            </a>
            <a href="#about" className="btn btn--outline" onClick={e => scrollTo(e, '#about')}>
              About Me
            </a>
          </div>
        </div>

        {/* Decorative orbital sphere*/}
        <div className="hero__orb" aria-hidden="true" />

        {/* Scroll hint */}
        <div className="hero__scroll" aria-hidden="true">
          <div className="hero__scroll-line" />
          <span>Scroll</span>
        </div>
      </div>
    </section>
  );
}export const SOCIALS = [
  {
    label: 'GitHub',
    href: '#',
    svg: (
      <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.38 7.86 10.9.57.1.78-.25.78-.55v-1.93c-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.27-1.68-1.27-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.75 1.18 1.75 1.18 1.02 1.74 2.67 1.24 3.32.95.1-.74.4-1.24.72-1.53-2.55-.29-5.23-1.27-5.23-5.67 0-1.25.45-2.27 1.18-3.07-.12-.29-.51-1.46.11-3.04 0 0 .96-.31 3.15 1.18a10.9 10.9 0 012.87-.39c.97.01 1.95.13 2.87.39 2.18-1.49 3.14-1.18 3.14-1.18.63 1.58.23 2.75.11 3.04.74.8 1.18 1.82 1.18 3.07 0 4.41-2.69 5.38-5.25 5.66.41.36.78 1.06.78 2.13v3.17c0 .31.2.66.79.55A10.51 10.51 0 0023.5 12C23.5 5.73 18.27.5 12 .5z" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    href: '#',
    svg: (
      <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.07 2.07 0 110-4.14 2.07 2.07 0 010 4.14zM3.56 20.45h3.56V9H3.56v11.45zM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.73V1.73C24 .77 23.21 0 22.23 0z" />
      </svg>
    ),
  },
  {
    label: 'Twitter',
    href: '#',
    svg: (
      <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: 'Dribbble',
    href: '#',
    svg: (
      <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 0C5.37 0 0 5.37 0 12s5.37 12 12 12 12-5.37 12-12S18.63 0 12 0zm7.97 5.57a10.08 10.08 0 012.11 5.84c-.31-.07-3.37-.69-6.45-.3-.07-.17-.13-.34-.2-.51-.19-.47-.4-.93-.62-1.38 3.38-1.38 4.91-3.37 5.16-3.65zM12 2.03c2.35 0 4.5.82 6.17 2.17-.21.26-1.6 2.12-4.86 3.34C11.7 5.03 10.1 3.07 9.85 2.74A10.1 10.1 0 0112 2.03zM7.6 3.45c.23.31 1.85 2.28 3.44 4.74C7.02 9.25 4 9.22 3.68 9.21A10.08 10.08 0 017.6 3.45zM1.97 12.01v-.26c.31.01 3.9.05 7.6-1.05.21.41.41.83.59 1.25l-.61.17c-3.83 1.24-5.86 4.63-6.03 4.93A10.02 10.02 0 011.97 12zm10.03 10c-2.18 0-4.19-.7-5.81-1.88.14-.28 1.74-3.38 5.97-4.86l.07-.02a35.97 35.97 0 011.87 6.65 9.98 9.98 0 01-2.1.11zm4.04-1.15a37.9 37.9 0 00-1.73-6.19c2.87-.46 5.39.29 5.71.39a10.08 10.08 0 01-3.98 5.8z" />
      </svg>
    ),
  },
];

