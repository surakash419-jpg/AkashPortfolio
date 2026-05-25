import React, { useEffect, useRef, useState } from 'react';
import './Stats.css';

const STATS = [
  { num: '120+', label: 'Projects Shipped' },
  { num: '8 yrs', label: 'Experience' },
  { num: '98%',  label: 'Client Satisfaction' },
  { num: '40+',  label: 'Happy Clients' },
];

export default function Stats() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } }, { threshold: 0.2 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div className="stats-bar" ref={ref} role="region" aria-label="Key stats">
      <div className="container">
        <div className="stats-bar__inner">
          {STATS.map(({ num, label }, i) => (
            <div
              key={label}
              className={`stat fade-in${visible ? ' visible' : ''}`}
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="stat__num">{num}</div>
              <div className="stat__label">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
