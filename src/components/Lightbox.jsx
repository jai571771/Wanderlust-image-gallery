import React, { useEffect } from 'react';

export default function Lightbox({
  image,
  isLiked,
  onLikeToggle,
  onClose,
  onPrev,
  onNext
}) {
  if (!image) return null;

  const { id, title, location, url, photographer, category, description, likes, date } = image;

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    
    // Disable body scroll when modal is active
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [onClose, onPrev, onNext]);

  // Click handler to close when clicking the overlay background (not the container)
  const handleOverlayClick = (e) => {
    if (e.target.classList.contains('lightbox-overlay')) {
      onClose();
    }
  };

  // Format date to a readable string (e.g. May 12, 2024)
  const formatDate = (dateStr) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateStr).toLocaleDateString('en-US', options);
  };

  return (
    <div className="lightbox-overlay" onClick={handleOverlayClick}>
      {/* Close button */}
      <button 
        className="close-lightbox-btn" 
        onClick={onClose} 
        aria-label="Close Lightbox"
        title="Close (Esc)"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" style={{ width: 24, height: 24 }}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
        </svg>
      </button>

      {/* Navigation Arrows */}
      <button 
        className="nav-arrow prev" 
        onClick={onPrev} 
        aria-label="Previous image"
        title="Previous (Left Arrow)"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
        </svg>
      </button>

      <button 
        className="nav-arrow next" 
        onClick={onNext} 
        aria-label="Next image"
        title="Next (Right Arrow)"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
        </svg>
      </button>

      {/* Main Lightbox Content Dialog */}
      <div className="lightbox-content" role="dialog" aria-modal="true">
        {/* Left Side: Media Container */}
        <div className="lightbox-media">
          <img src={url} alt={title} className="lightbox-img" />
        </div>

        {/* Right Side: Landmark Metadata Details */}
        <div className="lightbox-details">
          <div className="lightbox-info">
            <span className="lightbox-tag">{category}</span>
            <div className="lightbox-location">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
              </svg>
              <span>{location}</span>
            </div>
            <h2 className="lightbox-title">{title}</h2>
            <p className="lightbox-desc">{description}</p>
          </div>

          <div className="lightbox-meta-panel">
            <div className="lightbox-details-grid">
              <div className="lightbox-meta-item">
                <span className="meta-label">Photographer</span>
                <span className="meta-value">{photographer}</span>
              </div>
              <div className="lightbox-meta-item">
                <span className="meta-label">Captured on</span>
                <span className="meta-value">{formatDate(date)}</span>
              </div>
            </div>

            <div className="lightbox-actions">
              <button 
                className={`lightbox-like-btn ${isLiked ? 'liked' : ''}`}
                onClick={() => onLikeToggle(id)}
              >
                <svg viewBox="0 0 24 24" style={{ width: 16, height: 16 }}>
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                </svg>
                {isLiked ? 'Liked' : 'Like Place'}
              </button>

              <span className="lightbox-keyboard-hint">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" style={{ width: 14, height: 14 }}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
                </svg>
                Use arrows to navigate
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" style={{ width: 14, height: 14 }}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                </svg>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
