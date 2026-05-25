import React, { useRef } from 'react';
import { useFadeIn } from '../hooks/useFadeIn';
import './Services.css';

const SERVICES = [
  {
    icon: '⚡',
    title: 'Web Development',
    desc: 'Blazing-fast, responsive websites and web apps built with modern frameworks. From landing pages to complex SaaS platforms — performance first, always.',
    tags: ['React', 'Next.js', 'TypeScript'],
  },
  {
    icon: '🎨',
    title: 'UI/UX Design',
    desc: 'Pixel-perfect interfaces that users love. I translate complex ideas into intuitive, accessible designs with meticulous attention to detail.',
    tags: ['Figma', 'Prototyping', 'Design Systems'],
  },
  {
    icon: '☁️',
    title: 'Cloud & Backend',
    desc: 'Scalable APIs, microservices, and cloud infrastructure that grows with your business. Secure, reliable, and cost-optimized architecture.',
    tags: ['Node.js', 'AWS', 'PostgreSQL'],
  },
];

function ServiceCard({ icon, title, desc, tags, delay }) {
  const [ref, visible] = useFadeIn();

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const cx = rect.left + rect.width  / 2;
    const cy = rect.top  + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width  / 2);
    const dy = (e.clientY - cy) / (rect.height / 2);
    e.currentTarget.style.transform = `translateY(-8px) rotateX(${-dy * 4}deg) rotateY(${dx * 4}deg)`;
  };
  const handleMouseLeave = (e) => { e.currentTarget.style.transform = ''; };

  return (
    <div
      ref={ref}
      className={`service-card glass fade-in${visible ? ' visible' : ''}`}
      style={{ transitionDelay: delay }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="service-card__line" />
      <div className="service-card__icon">{icon}</div>
      <h3 className="service-card__title">{title}</h3>
      <p className="service-card__desc">{desc}</p>
      <div className="service-card__tags">
        {tags.map(tag => <span key={tag} className="service-card__tag">{tag}</span>)}
      </div>
    </div>
  );
}

export default function Services() {
  const [hRef, hVisible] = useFadeIn();

  return (
    <section id="services" className="section services-section">
      <div className="container">
        <div ref={hRef} className={`services__header fade-in${hVisible ? ' visible' : ''}`}>
          <div className="section__label" style={{ justifyContent: 'center' }}>What I Do</div>
          <h2 className="section__title">Services built for <span className="gradient-text">impact</span></h2>
          <p>From concept to launch, I deliver end-to-end digital solutions that drive results and exceed expectations.</p>
        </div>

        <div className="services__grid">
          {SERVICES.map((s, i) => (
            <ServiceCard key={s.title} {...s} delay={`${i * 0.12}s`} />
          ))}
        </div>
      </div>
    </section>
  );
}
