import React, { useState } from 'react';
import { STRAINS } from '../data/pagesData';
import { PRODUCTS } from '../data/products';
import { RosetteIcon, LeafEmblem } from '../components/PopArtIcons';

export default function StrainsPage({ onAddToCart, onNavigate }) {
  const [activeId, setActiveId] = useState(STRAINS[0].id);
  const flowerProduct = PRODUCTS.find((p) => p.category === 'cannabis');

  return (
    <div className="page-view">
      {/* Crimson Pop-Art Banner */}
      <section className="page-banner banner-crimson">
        <div className="banner-inner">
          <div className="banner-emblem-row">
            <RosetteIcon size={40} />
            <LeafEmblem size={42} />
            <RosetteIcon size={40} />
          </div>
          <p className="banner-eyebrow">SUN-GROWN GENETICS · TERPENE ARCHIVE</p>
          <h1 className="banner-title">OUR STRAINS</h1>
          <div className="hero-double-rule" aria-hidden="true" />
          <p className="banner-sub">
            Cultivated in living soil under natural sunlight, slow-cured in cold
            vaults, and lab-verified for terpene richness.
          </p>
        </div>
      </section>

      {/* Strain Switcher Bar */}
      <div className="strain-tabs">
        {STRAINS.map((s) => (
          <button
            key={s.id}
            type="button"
            className={`strain-tab-btn ${activeId === s.id ? 'is-active' : ''}`}
            onClick={() => setActiveId(s.id)}
          >
            <span>{s.name}</span>
            <small>{s.type}</small>
          </button>
        ))}
      </div>

      {/* Detailed Strain Feature Splits */}
      {STRAINS.filter((s) => s.id === activeId).map((strain) => (
        <section
          key={strain.id}
          className={`psf-split ${
            strain.colorTheme === 'crimson' ? 'psf-bg-indigo' : 'psf-bg-teal'
          }`}
        >
          <div className="psf-split-media">
            <img src={strain.image} alt={strain.name} />
          </div>

          <div className="psf-split-copy strain-detail-copy">
            <span className="psf-eyebrow-light">
              {strain.type} · THC {strain.thc}
            </span>
            <h2 className="psf-split-title">{strain.name}</h2>
            <p className="psf-split-text">{strain.description}</p>

            <div className="strain-meta-grid">
              <div>
                <span>LINEAGE</span>
                <strong>{strain.lineage}</strong>
              </div>
              <div>
                <span>HARVEST</span>
                <strong>{strain.harvest}</strong>
              </div>
            </div>

            <div className="terpene-chart">
              <p className="terpene-heading">TERPENE PROFILE</p>
              {strain.terpenes.map((t) => (
                <div key={t.name} className="terpene-row">
                  <div className="terpene-labels">
                    <span>{t.name}</span>
                    <span>
                      {t.note} · {t.pct}%
                    </span>
                  </div>
                  <div className="terpene-track">
                    <div
                      className="terpene-bar"
                      style={{ width: `${Math.min(100, t.pct * 56)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="strain-aromas">
              {strain.aromas.map((a) => (
                <span key={a} className="aroma-chip">
                  {a}
                </span>
              ))}
            </div>

            <div className="strain-cta-row">
              {flowerProduct && (
                <button
                  type="button"
                  className="psf-btn psf-btn-yellow"
                  onClick={() => onAddToCart(flowerProduct, 1)}
                >
                  <span>ADD 3.5G TO BAG — ${flowerProduct.price}</span>
                  <span>→</span>
                </button>
              )}
              <button
                type="button"
                className="psf-btn-text"
                onClick={() => onNavigate('shop', 'cannabis')}
              >
                <span>SHOP ALL FLOWER</span>
                <span>→</span>
              </button>
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
