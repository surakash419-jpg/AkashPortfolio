import React from 'react';
import './Footer.css';
import { SOCIALS } from './Hero';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__inner">
          <div>
            <div className="footer__brand gradient-text">NexDev</div>
            <p className="footer__copy">© 2026 Alex Mercer. All rights reserved.</p>
          </div>
          <div className="footer__social" role="list" aria-label="Social media links">
            {SOCIALS.map(({ label, href, svg }) => (
              <a key={label} href={href} className="social-link" aria-label={label} role="listitem">
                {svg}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
