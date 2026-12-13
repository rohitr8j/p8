import React, { useState, useEffect, useMemo } from 'react';
import ThreeCanvas from './components/ThreeCanvas';
import AgeGate from './components/AgeGate';
import Navbar from './components/Navbar';
import ProductModal from './components/ProductModal';
import CartDrawer from './components/CartDrawer';
import PaperPoster from './components/PaperPoster';
import ShopPage from './pages/ShopPage';
import StrainsPage from './pages/StrainsPage';
import RitualPage from './pages/RitualPage';
import StockistsPage from './pages/StockistsPage';
import AboutPage from './pages/AboutPage';
import { CATEGORIES, PRODUCTS } from './data/products';

const VALID_PAGES = ['home', 'shop', 'strains', 'ritual', 'stockists', 'about'];

function getPageFromHash() {
  const raw = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  return VALID_PAGES.includes(raw) ? raw : 'home';
}

export default function App() {
  const [phase, setPhase] = useState('gated'); // 'gated' | 'entering' | 'active'
  const [currentPage, setCurrentPage] = useState(getPageFromHash);
  const [region, setRegion] = useState('IN');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProduct, setActiveProduct] = useState(null);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [quickSelectCat, setQuickSelectCat] = useState('cannabis');
  const [subscribed, setSubscribed] = useState(false);

  // Sync with browser hash navigation (Back / Forward)
  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(getPageFromHash());
      window.scrollTo({ top: 0, behavior: 'instant' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    document.body.style.overflow = phase === 'gated' ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [phase]);

  const navigate = (page, category = null) => {
    const target = VALID_PAGES.includes(page) ? page : 'home';
    if (category) {
      setSelectedCategory(category);
      setSearchQuery('');
    }
    setCurrentPage(target);
    window.location.hash = target === 'home' ? '/' : `/${target}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAgeVerify = (chosenRegion) => {
    setRegion(chosenRegion || 'IN');
    setPhase('entering');
    window.scrollTo({ top: 0, behavior: 'instant' });
    setTimeout(() => {
      setPhase('active');
    }, 650);
  };

  const handleReplayGate = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setPhase('gated');
  };

  const filteredHomeProducts = useMemo(() => {
    if (selectedCategory === 'all') return PRODUCTS;
    return PRODUCTS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const addToCart = (product, qty = 1) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.id === product.id ? { ...i, qty: i.qty + qty } : i
        );
      }
      return [...prev, { ...product, qty }];
    });
  };

  const updateCartQty = (id, nextQty) => {
    if (nextQty <= 0) {
      setCart((prev) => prev.filter((i) => i.id !== id));
    } else {
      setCart((prev) =>
        prev.map((i) => (i.id === id ? { ...i, qty: nextQty } : i))
      );
    }
  };

  const removeCartItem = (id) => {
    setCart((prev) => prev.filter((i) => i.id !== id));
  };

  const clearCart = () => setCart([]);

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <div id="top" className="psf-shell">
      {/* 21+ Age Gate (Royal Indigo + Marigold) */}
      {phase !== 'active' && (
        <AgeGate onVerify={handleAgeVerify} exiting={phase === 'entering'} />
      )}

      {/* Fixed 57px Hairline Top Bar */}
      <Navbar
        currentPage={currentPage}
        onNavigate={navigate}
        cartCount={cartCount}
        region={region}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onOpenCart={() => setCartOpen(true)}
        onReplayGate={handleReplayGate}
      />

      <main className="psf-main">
        {currentPage === 'home' && (
          <>
            {/* 1. JADI BUTI POP-ART FULL-BLEED THREE.JS HERO (ACTIVATES AFTER 21+) */}
            <section className="psf-hero">
              <ThreeCanvas active={phase !== 'gated'} />
              <div className="hero-title-lockup">
                <span className="hero-top-tag">
                  SUN-GROWN BOTANICALS · EST. 2026
                </span>
                <h1 className="psf-hero-wordmark">BABAJI KI BOOTI</h1>
                <div className="hero-double-rule" aria-hidden="true" />
                <span className="hero-sub-tag">
                  CANNABIS · ROLLING PAPERS · LIGHTERS · GRINDERS · TRAYS
                </span>
              </div>
            </section>

            {/* 2. FEATURE SPLIT BLOCK 1 (IMAGE LEFT / PEACOCK TEAL #00a896 RIGHT) */}
            <section className="psf-split psf-bg-teal">
              <div className="psf-split-media">
                <img
                  src="/images/cannabis.jpg"
                  alt="Pink Kush Sun-Grown Flower"
                />
              </div>
              <div className="psf-split-copy">
                <span className="psf-eyebrow-light">NEW HARVEST</span>
                <h2 className="psf-split-title">PINK KUSH SUN-GROWN</h2>
                <p className="psf-split-text">
                  Grown under natural greenhouse sunlight, hang-dried, and
                  hand-trimmed. Dense emerald flower with sweet vanilla, white
                  pepper, and bright citrus aromatics.
                </p>
                <button
                  type="button"
                  className="psf-btn psf-btn-yellow"
                  onClick={() => navigate('strains')}
                >
                  <span>EXPLORE STRAINS</span>
                  <span>→</span>
                </button>
              </div>
            </section>

            {/* 3. FEATURE SPLIT BLOCK 2 (CRIMSON RED #b8142c LEFT / IMAGE RIGHT) */}
            <section className="psf-split psf-split-reverse psf-bg-crimson">
              <div className="psf-split-copy">
                <span className="psf-eyebrow-light">UNBLEACHED</span>
                <h2 className="psf-split-title">RAW HEMP ROLLING PAPERS</h2>
                <p className="psf-split-text">
                  Cold-pressed unrefined organic hemp fibers sealed with natural
                  acacia sap. Ultra-thin 12.5 gsm weave for a slow, even burn
                  and pure terpene flavour.
                </p>
                <button
                  type="button"
                  className="psf-btn psf-btn-yellow"
                  onClick={() => navigate('shop', 'rolling-papers')}
                >
                  <span>SHOP PAPERS</span>
                  <span>→</span>
                </button>
              </div>
              <div className="psf-split-media psf-split-poster">
                <PaperPoster />
              </div>
            </section>

            {/* 4. HAIRLINE PRODUCT GRID (#fff9ec) */}
            <section id="products" className="psf-products-section">
              <div className="psf-products-head home-products-bar">
                <div
                  className="psf-filter-row"
                  role="tablist"
                  aria-label="Categories"
                >
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      role="tab"
                      aria-selected={selectedCategory === cat.id}
                      className={`psf-filter-btn ${
                        selectedCategory === cat.id ? 'is-active' : ''
                      }`}
                      onClick={() => setSelectedCategory(cat.id)}
                    >
                      {cat.label.toUpperCase()}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  className="psf-link-btn psf-link-add"
                  onClick={() => navigate('shop', 'all')}
                >
                  FULL SHOP PAGE →
                </button>
              </div>

              <div className="psf-product-grid">
                {filteredHomeProducts.map((product) => (
                  <article key={product.id} className="psf-card">
                    <div
                      className="psf-card-media"
                      onClick={() => setActiveProduct(product)}
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        loading="lazy"
                      />
                      <span className="psf-card-new">{product.badge}</span>
                    </div>

                    <div className="psf-card-body">
                      <span className="psf-card-cat">
                        {product.categoryLabel}
                      </span>
                      <h3
                        className="psf-card-title"
                        onClick={() => setActiveProduct(product)}
                      >
                        {product.name}
                      </h3>

                      <div className="psf-card-meta">
                        <span className="psf-tag">{product.thc}</span>
                        <span className="psf-card-price">${product.price}</span>
                      </div>

                      <div className="psf-card-actions">
                        <button
                          type="button"
                          className="psf-link-btn"
                          onClick={() => setActiveProduct(product)}
                        >
                          MORE INFO
                        </button>
                        <button
                          type="button"
                          className="psf-link-btn psf-link-add"
                          onClick={() => addToCart(product, 1)}
                        >
                          ADD TO BAG →
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* 5. EDITORIAL SPLIT BLOCK 3 (IMAGE LEFT / ROYAL INDIGO #283384 RIGHT) */}
            <section className="psf-split psf-bg-indigo">
              <div className="psf-split-media">
                <img
                  src="/images/tray.jpg"
                  alt="Walnut Rolling Tray and Ritual Hardware"
                />
              </div>
              <div className="psf-split-copy">
                <span className="psf-eyebrow-light">THE RITUAL</span>
                <h2 className="psf-split-title">THE PROOF IS IN THE CRAFT</h2>
                <p className="psf-split-text">
                  From CNC-milled 7075 aluminum grinders and refillable brass
                  torches to hand-oiled American walnut rolling trays — honest
                  objects built to live in the open.
                </p>
                <button
                  type="button"
                  className="psf-btn-text"
                  onClick={() => navigate('ritual')}
                >
                  <span>READ THE 4-STEP RITUAL GUIDE</span>
                  <span>→</span>
                </button>
              </div>
            </section>

            {/* 6. PREFOOTER 50/50 SPLIT (MARIGOLD + PEACOCK TEAL) */}
            <section className="psf-prefooter">
              <div className="psf-subscribe">
                <h3>GET ON OUR LIST</h3>
                <p>
                  Small-batch harvests, unbleached paper drops, and hardware
                  editions.
                </p>

                {subscribed ? (
                  <p className="psf-sub-thanks">
                    THANK YOU — YOU ARE ON THE LIST.
                  </p>
                ) : (
                  <form
                    className="psf-sub-form"
                    onSubmit={(e) => {
                      e.preventDefault();
                      setSubscribed(true);
                    }}
                  >
                    <div className="psf-input-grid">
                      <input type="text" placeholder="First Name" required />
                      <input type="text" placeholder="Last Name" required />
                      <input
                        type="email"
                        placeholder="Email Address"
                        required
                      />
                      <input type="text" placeholder="Age (21+)" required />
                    </div>
                    <button type="submit" className="psf-btn psf-btn-dark">
                      <span>SUBMIT</span>
                      <span>→</span>
                    </button>
                  </form>
                )}
              </div>

              <div className="psf-where">
                <h3>EXPLORE BY CATEGORY</h3>
                <p>Jump straight to any of our five core botanical lines.</p>

                <select
                  className="psf-select"
                  value={quickSelectCat}
                  onChange={(e) => setQuickSelectCat(e.target.value)}
                  aria-label="Choose category"
                >
                  <option value="cannabis">Cannabis Flower</option>
                  <option value="rolling-papers">Rolling Papers</option>
                  <option value="lighters">Lighters</option>
                  <option value="grinders">Grinders</option>
                  <option value="trays">Rolling Trays</option>
                </select>

                <button
                  type="button"
                  className="psf-btn psf-btn-yellow psf-btn-full"
                  onClick={() => navigate('shop', quickSelectCat)}
                >
                  <span>SHOP NOW</span>
                  <span>→</span>
                </button>
              </div>
            </section>
          </>
        )}

        {currentPage === 'shop' && (
          <ShopPage
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onSelectProduct={setActiveProduct}
            onAddToCart={addToCart}
          />
        )}

        {currentPage === 'strains' && (
          <StrainsPage onAddToCart={addToCart} onNavigate={navigate} />
        )}

        {currentPage === 'ritual' && (
          <RitualPage onNavigate={navigate} onAddToCart={addToCart} />
        )}

        {currentPage === 'stockists' && (
          <StockistsPage onNavigate={navigate} />
        )}

        {currentPage === 'about' && <AboutPage onNavigate={navigate} />}
      </main>

      {/* SHARED HAIRLINE FOOTER ACROSS ALL PAGES */}
      <footer className="psf-footer">
        <div className="psf-footer-grid">
          <div className="psf-footer-left">
            <p className="psf-footer-statement">
              Sun-grown cannabis flower, unbleached organic hemp rolling papers,
              refillable lighters, precision grinders, and walnut rolling trays.
            </p>
            <p className="psf-footer-mono">
              BABAJI KI BOOTI
              <br />
              HELLO@BABAJIKIBOOTI.COM
              <br />
              ADULT USE 21+ ONLY
            </p>
          </div>

          <div className="psf-footer-right">
            <div className="psf-footer-col">
              <h4>SHOP</h4>
              <button
                type="button"
                onClick={() => navigate('shop', 'cannabis')}
              >
                Cannabis
              </button>
              <button
                type="button"
                onClick={() => navigate('shop', 'rolling-papers')}
              >
                Rolling Papers
              </button>
              <button
                type="button"
                onClick={() => navigate('shop', 'lighters')}
              >
                Lighters
              </button>
              <button
                type="button"
                onClick={() => navigate('shop', 'grinders')}
              >
                Grinders
              </button>
              <button type="button" onClick={() => navigate('shop', 'trays')}>
                Rolling Trays
              </button>
            </div>

            <div className="psf-footer-col">
              <h4>PAGES</h4>
              <button type="button" onClick={() => navigate('home')}>
                Home
              </button>
              <button type="button" onClick={() => navigate('strains')}>
                Strains &amp; Terpenes
              </button>
              <button type="button" onClick={() => navigate('ritual')}>
                The Ritual Guide
              </button>
              <button type="button" onClick={() => navigate('stockists')}>
                Stockists
              </button>
              <button type="button" onClick={() => navigate('about')}>
                About &amp; Contact
              </button>
            </div>
          </div>
        </div>

        <div className="psf-footer-legal">
          <span>© 2026 BABAJI KI BOOTI. ALL RIGHTS RESERVED.</span>
          <span>PRIVACY POLICY | TERMS OF USE | 21+ ONLY</span>
        </div>
      </footer>

      <ProductModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onAddToCart={addToCart}
      />

      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={updateCartQty}
        onRemove={removeCartItem}
        onClear={clearCart}
      />
    </div>
  );
}
