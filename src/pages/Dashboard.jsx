
import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  ClipboardList,
} from 'lucide-react';

import ItemCard from '../components/ItemCard';
import { getItems } from '../services/storage';

function Dashboard() {
  // Load items from LocalStorage
  const [items, setItems] = useState(() => getItems());

  // Calculate statistics dynamically
  const total = items.length;

  const lost = items.filter(
    (item) => item.status?.toLowerCase() === 'lost'
  ).length;

  const found = items.filter(
    (item) => item.status?.toLowerCase() === 'found'
  ).length;

  // Display the four most recently added items.
  // saveItem() appends new items to the end of the array.
 const recentItems = items.slice(0, 4);

  // Refresh dashboard data from LocalStorage
  const handleRefresh = () => {
    setItems(getItems());
  };

  return (
    <div className="page-container">

      {/* Hero Section */}
      <section className="hero-box">
        <h1>Campus Lost &amp; Found</h1>

        <p>
          A central place for students to report lost belongings,
          post found items, and check recent campus reports.
        </p>

        <div className="hero-actions">
          <Link to="/report-lost" className="btn-primary">
            Report Lost Item
          </Link>

          <Link to="/report-found" className="btn-secondary">
            Report Found Item
          </Link>

          <Link to="/browse" className="btn-link">
            Browse All Items
          </Link>
        </div>
      </section>

      {/* Dynamic Statistics */}
      <section className="section-block">
        <h2>Dashboard Summary</h2>

        <div className="stats-grid">

          {/* Total Reports */}
          <div className="stat-card">
            <ClipboardList size={18} />

            <div>
              <p className="stat-number">{total}</p>
              <p className="stat-label">Total Reports</p>
            </div>
          </div>

          {/* Lost Items */}
          <div className="stat-card">
            <AlertCircle size={18} />

            <div>
              <p className="stat-number">{lost}</p>
              <p className="stat-label">Lost Items</p>
            </div>
          </div>

          {/* Found Items */}
          <div className="stat-card">
            <CheckCircle2 size={18} />

            <div>
              <p className="stat-number">{found}</p>
              <p className="stat-label">Found Items</p>
            </div>
          </div>

        </div>
      </section>

      {/* Recently Added Items */}
      <section className="section-block">

        <div className="section-header">
          <h2>Recently Added Items</h2>

          <button
            type="button"
            className="btn-secondary"
            onClick={handleRefresh}
          >
            Refresh List
          </button>
        </div>

        {recentItems.length > 0 ? (
          <div className="items-grid">
            {recentItems.map((item) => (
              <ItemCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <h2>No Reports Yet</h2>

            <p>
              No lost or found items have been reported yet.
              Be the first to report an item!
            </p>

            <Link to="/report-lost" className="btn-primary">
              Report an Item
            </Link>
          </div>
        )}

      </section>
    </div>
  );
}

export default Dashboard;
