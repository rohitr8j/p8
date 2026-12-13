import React from 'react';
import { Search, MapPin } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home', label: 'HOME' },
  { id: 'shop', label: 'SHOP' },
  { id: 'strains', label: 'STRAINS' },
  { id: 'ritual', label: 'RITUAL' },
  { id: 'stockists', label: 'STOCKISTS' },
  { id: 'about', label: 'ABOUT' },
];

export default function Navbar({
  currentPage,
  onNavigate,
  cartCount,
  region,
  searchQuery,
  onSearchChange,
  onOpenCart,
  onReplayGate,
}) {
  return (
    <header className="psf-header">
      <button
        type="button"
        className="psf-brand"
        onClick={() => onNavigate('home')}
        aria-label="BABAJI KI BOOTI Home"
      >
        BABAJI KI BOOTI
      </button>

      <nav className="psf-nav" aria-label="Main navigation">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={currentPage === item.id ? 'nav-is-active' : ''}
            onClick={() => onNavigate(item.id)}
          >
            {item.label}
          </button>
        ))}
      </nav>

      <div className="psf-search">
        <Search size={14} strokeWidth={1.5} />
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => {
            onSearchChange(e.target.value);
            if (e.target.value.trim() && currentPage !== 'shop') {
              onNavigate('shop');
            }
          }}
          placeholder="Search..."
          aria-label="Search products"
        />
      </div>

      <div className="psf-utility">
        <button
          type="button"
          className="psf-region-btn"
          onClick={onReplayGate}
          title="Change region / replay 21+ gate"
        >
          <MapPin size={13} strokeWidth={1.5} />
          <span>{region}</span>
        </button>

        <button
          type="button"
          className="psf-bag-btn"
          onClick={onOpenCart}
          aria-label="Open bag"
        >
          BAG ({cartCount})
        </button>
      </div>
    </header>
  );
}
