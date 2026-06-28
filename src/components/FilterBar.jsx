import React from 'react';

export default function FilterBar({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  sortBy,
  onSortChange,
  categories
}) {
  return (
    <div className="filter-bar">
      <div className="search-sort-row">
        {/* Search Input wrapper */}
        <div className="search-wrapper">
          <svg 
            className="search-icon" 
            xmlns="http://www.w3.org/2000/svg" 
            fill="none" 
            viewBox="0 0 24 24" 
            strokeWidth={2} 
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
          </svg>
          <input
            type="text"
            className="search-input"
            placeholder="Search destination, country or description..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>

        {/* Sort dropdown */}
        <div className="sort-wrapper">
          <label className="sort-label" htmlFor="gallery-sort">Sort By</label>
          <select
            id="gallery-sort"
            className="sort-select"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
          >
            <option value="default">Featured</option>
            <option value="likes">Most Liked</option>
            <option value="title">Alphabetical (A-Z)</option>
            <option value="date">Release Date</option>
          </select>
        </div>
      </div>

      {/* Categories Row */}
      <div className="category-row">
        {categories.map((category) => (
          <button
            key={category}
            className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
            onClick={() => onCategoryChange(category)}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
}
