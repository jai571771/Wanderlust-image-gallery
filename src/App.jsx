import React, { useState, useEffect, useMemo } from 'react';
import Header from './components/Header';
import FilterBar from './components/FilterBar';
import ImageCard from './components/ImageCard';
import Lightbox from './components/Lightbox';
import Footer from './components/Footer';
import { imagesData } from './data/images';

export default function App() {
  // Theme state (dark/light)
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('wanderlust_theme');
    if (saved) return saved === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  // Search, filter, and sorting states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('default');

  // Liked images state (persisted in localStorage)
  const [likedIds, setLikedIds] = useState(() => {
    const saved = localStorage.getItem('wanderlust_liked_ids');
    return saved ? JSON.parse(saved) : [];
  });

  // Lightbox state (stores the active image ID)
  const [activeImageId, setActiveImageId] = useState(null);

  // Apply dark class to html document element
  useEffect(() => {
    localStorage.setItem('wanderlust_theme', isDark ? 'dark' : 'light');
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  // Persist liked IDs in localStorage
  useEffect(() => {
    localStorage.setItem('wanderlust_liked_ids', JSON.stringify(likedIds));
  }, [likedIds]);

  // Extract unique categories dynamically from imagesData
  const categories = useMemo(() => {
    const unique = new Set(imagesData.map(img => img.category));
    return ['All', ...unique];
  }, []);

  // Filter images based on search query and category
  const filteredImages = useMemo(() => {
    return imagesData.filter((image) => {
      const matchesCategory = selectedCategory === 'All' || image.category === selectedCategory;
      const cleanQuery = searchQuery.trim().toLowerCase();
      const matchesSearch = 
        image.title.toLowerCase().includes(cleanQuery) ||
        image.location.toLowerCase().includes(cleanQuery) ||
        image.description.toLowerCase().includes(cleanQuery) ||
        image.photographer.toLowerCase().includes(cleanQuery);
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  // Sort filtered images
  const sortedAndFilteredImages = useMemo(() => {
    const items = [...filteredImages];
    if (sortBy === 'likes') {
      return items.sort((a, b) => {
        const aLikes = a.likes + (likedIds.includes(a.id) ? 1 : 0);
        const bLikes = b.likes + (likedIds.includes(b.id) ? 1 : 0);
        return bLikes - aLikes;
      });
    } else if (sortBy === 'title') {
      return items.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === 'date') {
      return items.sort((a, b) => new Date(b.date) - new Date(a.date));
    }
    // Default (Featured / id order)
    return items.sort((a, b) => a.id - b.id);
  }, [filteredImages, sortBy, likedIds]);

  // Find active image object and its index in sorted list for lightbox navigation
  const activeImage = useMemo(() => {
    return imagesData.find(img => img.id === activeImageId) || null;
  }, [activeImageId]);

  const activeIndexInFiltered = useMemo(() => {
    return sortedAndFilteredImages.findIndex(img => img.id === activeImageId);
  }, [sortedAndFilteredImages, activeImageId]);

  // Toggle like action
  const handleLikeToggle = (id) => {
    setLikedIds((prev) => 
      prev.includes(id) ? prev.filter(likedId => likedId !== id) : [...prev, id]
    );
  };

  // Lightbox navigation functions
  const handlePrevImage = () => {
    if (sortedAndFilteredImages.length === 0) return;
    const prevIndex = (activeIndexInFiltered - 1 + sortedAndFilteredImages.length) % sortedAndFilteredImages.length;
    setActiveImageId(sortedAndFilteredImages[prevIndex].id);
  };

  const handleNextImage = () => {
    if (sortedAndFilteredImages.length === 0) return;
    const nextIndex = (activeIndexInFiltered + 1) % sortedAndFilteredImages.length;
    setActiveImageId(sortedAndFilteredImages[nextIndex].id);
  };

  return (
    <div className="app-container">
      {/* Header and theme controls */}
      <Header 
        isDark={isDark} 
        onToggleTheme={() => setIsDark(!isDark)} 
      />

      {/* Filter and Search actions */}
      <FilterBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        sortBy={sortBy}
        onSortChange={setSortBy}
        categories={categories}
      />

      {/* Results Summary Info */}
      <div className="results-summary">
        <div className="results-count">
          Showing <span>{sortedAndFilteredImages.length}</span> of {imagesData.length} places
        </div>
        {likedIds.length > 0 && (
          <div className="liked-count">
            Favorites: <strong>{likedIds.length}</strong>
          </div>
        )}
      </div>

      {/* Dynamic Image Grid */}
      {sortedAndFilteredImages.length > 0 ? (
        <main className="gallery-grid">
          {sortedAndFilteredImages.map((image) => (
            <ImageCard
              key={image.id}
              image={image}
              isLiked={likedIds.includes(image.id)}
              onLikeToggle={handleLikeToggle}
              onOpenLightbox={() => setActiveImageId(image.id)}
            />
          ))}
        </main>
      ) : (
        // Empty Search State
        <div className="empty-state">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
          </svg>
          <h3>No Destinations Found</h3>
          <p>We couldn't find any places matching "{searchQuery}". Try modifying your keyword or changing the category filter.</p>
          <button 
            className="clear-search-btn"
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('All');
            }}
          >
            Clear Filters
          </button>
        </div>
      )}

      {/* Lightbox Modal Dialog Overlay */}
      {activeImage && (
        <Lightbox
          image={activeImage}
          isLiked={likedIds.includes(activeImage.id)}
          onLikeToggle={handleLikeToggle}
          onClose={() => setActiveImageId(null)}
          onPrev={handlePrevImage}
          onNext={handleNextImage}
        />
      )}

      {/* Footer credits and copyright */}
      <Footer />
    </div>
  );
}
