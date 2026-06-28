import React from 'react';

export default function ImageCard({ image, isLiked, onLikeToggle, onOpenLightbox }) {
  const { id, title, location, url, photographer, category, description, likes } = image;

  // Helper to extract photographer's initials for a placeholder avatar
  const getInitials = (name) => {
    return name
      .split(' ')
      .map(part => part[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  return (
    <article className="image-card">
      <div className="image-container">
        {/* Top Badges and Action Overlay */}
        <div className="card-overlay-top">
          <span className="category-badge">{category}</span>
          <button 
            className={`like-action-btn ${isLiked ? 'liked' : ''}`}
            onClick={(e) => {
              e.stopPropagation(); // Avoid triggering card click
              onLikeToggle(id);
            }}
            aria-label={isLiked ? "Unlike destination" : "Like destination"}
            title={isLiked ? "Unlike" : "Like"}
          >
            <svg viewBox="0 0 24 24">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
            </svg>
          </button>
        </div>

        {/* The Card Image */}
        <img 
          src={url} 
          alt={title} 
          className="gallery-img"
          loading="lazy"
        />
      </div>

      {/* Card Text Content and Details */}
      <div className="card-details">
        <div className="card-info">
          {/* Location Marker and Location */}
          <div className="card-location">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
            </svg>
            <span>{location}</span>
          </div>

          <h3 className="card-title">{title}</h3>
          <p className="card-desc">{description}</p>
        </div>

        {/* Footer info (Photographer initials, likes, and View Button) */}
        <div className="card-meta">
          <div className="photographer-info" title={`Photographed by ${photographer}`}>
            <div className="avatar">{getInitials(photographer)}</div>
            <span className="photographer-name">{photographer}</span>
          </div>

          <div className="action-row">
            <span className="likes-count">
              <svg viewBox="0 0 24 24">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
              </svg>
              {likes + (isLiked ? 1 : 0)}
            </span>
            <button 
              className="view-btn"
              onClick={onOpenLightbox}
              aria-label={`View details of ${title}`}
            >
              Explore
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
