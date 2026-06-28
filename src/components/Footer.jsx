import React from 'react';

export default function Footer() {
  return (
    <footer className="app-footer">
      <p>&copy; {new Date().getFullYear()} Wanderlust Gallery.</p>
      <p style={{ marginTop: '0.25rem', fontSize: '0.75rem', opacity: 0.75 }}>
        All landmark photography is credited to their respective photographers on Unsplash.
      </p>
    </footer>
  );
}
