
import { useState } from 'react';
import ItemCard from '../components/ItemCard';
import SearchBar from '../components/SearchBar';
import { CATEGORIES } from '../data/sampleItems';
import { getItems } from '../services/storage';

function BrowseItems() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');

  // Retrieve all stored items
  const items = getItems();

  // Filter items based on search, category and status
  const displayedItems = items.filter((item) => {
    // Search by name, description or location
    const query = searchQuery.trim().toLowerCase();

    const matchesSearch =
      (item.name || '').toLowerCase().includes(query) ||
      (item.description || '').toLowerCase().includes(query) ||
      (item.location || '').toLowerCase().includes(query);

    // Filter by category
    const matchesCategory =
      selectedCategory === 'All' ||
      item.category === selectedCategory;

    // Filter by Lost or Found status
    const matchesStatus =
      selectedStatus === 'All' ||
      (item.status || '').toLowerCase() ===
        selectedStatus.toLowerCase();

    // All three conditions must be satisfied
    return matchesSearch && matchesCategory && matchesStatus;
  });

  // Reset all filters
  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedStatus('All');
  };

  return (
    <div className="page-container">
      <h1>Browse Lost &amp; Found Items</h1>

      <p className="page-subtitle">
        Search through reported belongings across campus.
      </p>

      <div className="filters-bar">

        {/* Search */}
        <SearchBar
          value={searchQuery}
          onChange={setSearchQuery}
        />

        {/* Category Filter */}
        <div className="filter-control">
          <label htmlFor="category-select">
            Category:
          </label>

          <select
            id="category-select"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="All">All Categories</option>

            {CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        {/* Status Filter */}
        <div className="filter-control">
          <label htmlFor="status-select">
            Status:
          </label>

          <select
            id="status-select"
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
          >
            <option value="All">All Items</option>
            <option value="lost">Lost</option>
            <option value="found">Found</option>
          </select>
        </div>

        {/* Reset Button */}
        <button
          type="button"
          className="btn-secondary"
          onClick={handleClearFilters}
        >
          Reset
        </button>

      </div>

      {/* Results Count */}
      <p className="page-subtitle">
        Showing {displayedItems.length} of {items.length} items.
      </p>

      {/* Display Items or Empty State */}
      {displayedItems.length > 0 ? (
        <div className="items-grid">
          {displayedItems.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <h2>No items found</h2>

          <p>
            Sorry, no items match your search or selected filters.
            Try another keyword or change your filters.
          </p>

          <button
            type="button"
            className="btn-primary"
            onClick={handleClearFilters}
          >
            Clear All Filters
          </button>
        </div>
      )}
    </div>
  );
}

export default BrowseItems;
