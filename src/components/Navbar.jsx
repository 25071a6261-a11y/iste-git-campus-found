
import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { PackageSearch, Menu, X } from 'lucide-react';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand" onClick={closeMenu}>
          <PackageSearch size={22} />
          <span>Campus Lost &amp; Found</span>
        </Link>

        <button
          type="button"
          className="navbar-menu-toggle"
          onClick={() => setMenuOpen((previous) => !previous)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <nav
          id="main-navigation"
          className={`navbar-links ${menuOpen ? 'navbar-links-open' : ''}`}
          aria-label="Main navigation"
        >
          <NavLink to="/" end onClick={closeMenu}>
            Dashboard
          </NavLink>

          <NavLink to="/browse" onClick={closeMenu}>
            Browse Items
          </NavLink>

          <NavLink to="/report-lost" onClick={closeMenu}>
            Report Lost
          </NavLink>

          <NavLink to="/report-found" onClick={closeMenu}>
            Report Found
          </NavLink>

          <NavLink to="/about" onClick={closeMenu}>
            About / Help
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
