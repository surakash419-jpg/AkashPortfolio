import React from 'react';
import './Toast.css';

export default function Toast({ show }) {
  return (
    <div className={`toast${show ? ' show' : ''}`} role="alert" aria-live="polite">
      ✓ &nbsp;Message sent! I'll be in touch soon.
    </div>
  );
}
