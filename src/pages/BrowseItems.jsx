
import { useState } from 'react';
import ItemCard from '../components/ItemCard';
import SearchBar from '../components/SearchBar';
import { CATEGORIES } from '../data/sampleItems';
import { getItems } from '../services/storage';

const CAMPUS_LOCATIONS = [
  'Library',
  'Canteen',
  'Labs',
  'Auditorium',
];

function BrowseItems() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedLocation, setSelectedLocation] = useState('All');

  const items = getItems();

  const filteredItems = items.filter((item) => {
    const search = searchQuery.toLowerCase();

    const matchesSearch =
      item.name?.toLowerCase().includes(search) ||
      item.description?.toLowerCase().includes(search) ||
      item.location?.toLowerCase().includes(search);

    const matchesCategory =
      selectedCategory === 'All' ||
      item.category === selectedCategory;

    const matchesStatus =
      selectedStatus === 'All' ||
      item.status?.toLowerCase() === selectedStatus.toLowerCase();

    const matchesLocation =
      selectedLocation === 'All' ||
      item.location?.toLowerCase().includes(
        selectedLocation.toLowerCase()
      );

    return (
      matchesSearch &&
      matchesCategory &&
      matchesStatus &&
      matchesLocation
    );
  });

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedStatus('All');
    setSelectedLocation('All');
  };

  const hasActiveFilters =
    searchQuery !== '' ||
    selectedCategory !== 'All' ||
    selectedStatus !== 'All' ||
    selectedLocation !== 'All';

  return (
    <div className="page-container">
      <h1>Browse Items</h1>

      <p className="page-subtitle">
        Search and filter reported lost and found items.
      </p>

      <div className="filters-bar">
        <SearchBar
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />

        <div className="filter-control">
          <label htmlFor="category-filter">Category</label>
          <select
            id="category-filter"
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

        <div className="filter-control">
          <label htmlFor="status-filter">Status</label>
          <select
            id="status-filter"
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
          >
            <option value="All">All Statuses</option>
            <option value="lost">Lost</option>
            <option value="found">Found</option>
          </select>
        </div>

        {/* Campus Location Filter */}
        <div className="filter-control">
          <label htmlFor="location-filter">
            Campus Location
          </label>

          <select
            id="location-filter"
            value={selectedLocation}
            onChange={(e) => setSelectedLocation(e.target.value)}
          >
            <option value="All">All Locations</option>

            {CAMPUS_LOCATIONS.map((location) => (
              <option key={location} value={location}>
                {location}
              </option>
            ))}
          </select>
        </div>

        {/* Clear Filter Button */}
        {hasActiveFilters && (
          <button
            type="button"
            className="btn-secondary"
            onClick={clearFilters}
          >
            Clear Filters
          </button>
        )}
      </div>

      <p className="results-count">
        Showing {filteredItems.length} of {items.length} items
      </p>

      {filteredItems.length > 0 ? (
        <div className="items-grid">
          {filteredItems.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <h3>No items found</h3>
          <p>
            Try changing your campus location or other filters.
          </p>

          <button
            type="button"
            className="btn-primary"
            onClick={clearFilters}
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
}

export default BrowseItems;
