
import { Search } from 'lucide-react';

function SearchBar({ value, onChange }) {
  const handleSubmit = (e) => {
    e.preventDefault();

    // Search filtering is handled automatically
    // by BrowseItems whenever the input changes.
  };

  return (
    <form
      className="search-bar"
      onSubmit={handleSubmit}
      role="search"
    >
      <div className="search-input-wrapper">
        <Search size={16} aria-hidden="true" />

        <input
          type="search"
          placeholder="Search items by name, description, or location..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-label="Search lost and found items"
        />
      </div>

      <button type="submit" className="btn-secondary">
        Search
      </button>
    </form>
  );
}

export default SearchBar;
