import React from 'react';
import { useFadeIn } from '../hooks/useFadeIn';
import './About.css';

const SKILLS = ['React', 'Next.js', 'TypeScript', 'Node.js', 'GraphQL', 'PostgreSQL', 'AWS', 'Docker', 'Figma'];

export default function About() {
  const [ref1, v1] = useFadeIn();
  const [ref2, v2] = useFadeIn();

  return (
    <section id="about" className="section">
      <div className="container">
        <div className="about__grid">
          {/* Visual / code card */}
          <div ref={ref1} className={`about__visual fade-in${v1 ? ' visible' : ''}`}>
            <div className="about__frame glass">
              <div className="about__code-card">
                <div><span className="cm">// About the developer</span></div>
                <br />
                <div><span className="kw">const</span> developer = {'{'}</div>
                <div>&nbsp;&nbsp;name: <span className="str">"Alex Mercer"</span>,</div>
                <div>&nbsp;&nbsp;role: <span className="str">"Full-Stack Dev"</span>,</div>
                <div>&nbsp;&nbsp;experience: <span className="num">10</span>,</div>
                <div>&nbsp;&nbsp;passion: <span className="str">"pixel-perfect UI"</span>,</div>
                <div>&nbsp;&nbsp;skills: [</div>
                <div>&nbsp;&nbsp;&nbsp;&nbsp;<span className="str">"React"</span>, <span className="str">"Node.js"</span>,</div>
                <div>&nbsp;&nbsp;&nbsp;&nbsp;<span className="str">"TypeScript"</span>, <span className="str">"AWS"</span></div>
                <div>&nbsp;&nbsp;],</div>
                <div>&nbsp;&nbsp;<span className="fn">available</span>: () =&gt; <span className="kw">true</span></div>
                <div>{'};'}</div>
                <br />
                <div><span className="cm">// Let's build something great</span></div>
              </div>
            </div>
            <div className="about__badge-floating glass">
              <div className="num">10+</div>
              <div className="lbl">Years of Code</div>
            </div>
          </div>

          {/* Text */}
          <div ref={ref2} className={`about__text fade-in${v2 ? ' visible' : ''}`} style={{ transitionDelay: '0.15s' }}>
            <div className="section__label">About Me</div>
            <h2 className="section__title">
              Passionate about <span className="gradient-text">creating digital experiences</span>
            </h2>
            <p>
              Hey! I'm Alex — a full-stack developer with over 8 years of experience building
              web applications that are fast, accessible, and genuinely delightful to use.
            </p>
            <p>
              I specialize in React, Node.js, and cloud infrastructure, but my real obsession
              is the intersection of engineering and design — where function meets beauty.
              I believe every pixel matters and every millisecond counts.
            </p>
            <p>
              When I'm not deep in code, I'm exploring new design trends, contributing to
              open-source projects, or mentoring aspiring developers to level up their craft.
            </p>

            <div className="about__skills">
              {SKILLS.map(skill => (
                <span key={skill} className="skill-tag">{skill}</span>
              ))}
            </div>

            <div className="about__actions">
              <a href="#contact" className="btn btn--primary">Work With Me</a>
              <a href="#services" className="btn btn--outline">View Services</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
