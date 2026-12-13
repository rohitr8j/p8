import React, { useState, useMemo } from 'react';
import { CATEGORIES, PRODUCTS } from '../data/products';
import { RosetteIcon, LeafEmblem } from '../components/PopArtIcons';

export default function ShopPage({
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  onSelectProduct,
  onAddToCart,
}) {
  const [sortBy, setSortBy] = useState('featured');

  const items = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      const catOk =
        selectedCategory === 'all' || p.category === selectedCategory;
      if (!catOk) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.mood.toLowerCase().includes(q)
      );
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [selectedCategory, searchQuery, sortBy]);

  const addFullKit = () => {
    PRODUCTS.forEach((p) => onAddToCart(p, 1));
  };

  return (
    <div className="page-view">
      {/* Pop-Art Page Header Banner */}
      <section className="page-banner banner-indigo">
        <div className="banner-inner">
          <div className="banner-emblem-row">
            <LeafEmblem size={34} />
            <RosetteIcon size={44} />
            <LeafEmblem size={34} />
          </div>
          <p className="banner-eyebrow">ALL FIVE CORE LINES · 21+ ONLY</p>
          <h1 className="banner-title">SHOP THE BOOTI</h1>
          <div className="hero-double-rule" aria-hidden="true" />
          <p className="banner-sub">
            Sun-grown cannabis flower, unbleached organic hemp rolling papers,
            brass torches, CNC grinders, and American walnut trays.
          </p>
        </div>
      </section>

      {/* Filter + Sort Control Strip */}
      <section className="shop-toolbar">
        <div className="psf-filter-row" role="tablist" aria-label="Categories">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat.id}
              className={`psf-filter-btn ${
                selectedCategory === cat.id ? 'is-active' : ''
              }`}
              onClick={() => onSelectCategory(cat.id)}
            >
              {cat.label.toUpperCase()} ({cat.count})
            </button>
          ))}
        </div>

        <div className="shop-toolbar-right">
          {searchQuery && (
            <button
              type="button"
              className="psf-link-btn"
              onClick={() => onSearchChange('')}
            >
              CLEAR “{searchQuery.toUpperCase()}” ×
            </button>
          )}
          <select
            className="shop-sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Sort products"
          >
            <option value="featured">SORT: FEATURED</option>
            <option value="price-asc">PRICE: LOW TO HIGH</option>
            <option value="price-desc">PRICE: HIGH TO LOW</option>
          </select>
        </div>
      </section>

      {/* Hairline Product Grid */}
      <section className="shop-grid-wrap">
        {items.length === 0 ? (
          <div className="shop-empty">
            <p>No items match your current filter.</p>
            <button
              type="button"
              className="psf-btn psf-btn-dark"
              onClick={() => {
                onSelectCategory('all');
                onSearchChange('');
              }}
            >
              <span>VIEW ALL PRODUCTS</span>
              <span>→</span>
            </button>
          </div>
        ) : (
          <div className="psf-product-grid">
            {items.map((product) => (
              <article key={product.id} className="psf-card">
                <div
                  className="psf-card-media"
                  onClick={() => onSelectProduct(product)}
                >
                  <img src={product.image} alt={product.name} loading="lazy" />
                  <span className="psf-card-new">{product.badge}</span>
                </div>

                <div className="psf-card-body">
                  <span className="psf-card-cat">{product.categoryLabel}</span>
                  <h3
                    className="psf-card-title"
                    onClick={() => onSelectProduct(product)}
                  >
                    {product.name}
                  </h3>
                  <p className="card-mood-line">{product.mood}</p>

                  <div className="psf-card-meta">
                    <span className="psf-tag">{product.thc}</span>
                    <span className="psf-card-price">${product.price}</span>
                  </div>

                  <div className="psf-card-actions">
                    <button
                      type="button"
                      className="psf-link-btn"
                      onClick={() => onSelectProduct(product)}
                    >
                      MORE INFO
                    </button>
                    <button
                      type="button"
                      className="psf-link-btn psf-link-add"
                      onClick={() => onAddToCart(product, 1)}
                    >
                      ADD TO BAG →
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Marigold Complete 5-Piece Bundle Strip */}
      <section className="bundle-strip">
        <div>
          <span className="bundle-eyebrow">COMPLETE 5-PIECE EDITION</span>
          <h2>GET ALL FIVE ESSENTIALS TOGETHER</h2>
          <p>
            Pink Kush Flower + Unbleached Hemp Papers + Brass Torch + 4-Piece
            Mill + Walnut Rolling Tray.
          </p>
        </div>
        <button
          type="button"
          className="psf-btn psf-btn-dark"
          onClick={addFullKit}
        >
          <span>ADD ALL 5 TO BAG — $230</span>
          <span>→</span>
        </button>
      </section>
    </div>
  );
}
