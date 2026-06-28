import React from 'react';

export default function Header({ isDark, onToggleTheme }) {
  return (
    <header className="app-header">
      <div className="brand-section">
        <h1>Wanderlust</h1>
        <p>Explore the most breathtaking landmarks and tourist spots across the globe</p>
      </div>
      
      <button 
        className="theme-toggle-btn" 
        onClick={onToggleTheme} 
        aria-label="Toggle Theme"
        title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
      >
        {isDark ? (
          // Sun Icon
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m0 13.5V21M9.75 15h.008v.008H9.75V15Zm0-6h.008v.008H9.75V9Zm6 6h.008v.008h-.008V15Zm0-6h.008v.008h-.008V9ZM4 12h2.25m13.5 0H21M5.757 6.757l1.591 1.591m11.314 11.314 1.591 1.591m-1.591-11.314-1.591 1.591m-11.314 11.314-1.591 1.591M12 7.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Z" />
          </svg>
        ) : (
          // Moon Icon
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z" />
          </svg>
        )}
      </button>
    </header>
  );
}
