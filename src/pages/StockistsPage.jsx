import React, { useState, useMemo } from 'react';
import { STOCKISTS } from '../data/pagesData';
import { RosetteIcon } from '../components/PopArtIcons';

const FILTER_REGIONS = ['ALL', 'IN', 'CA', 'US', 'INT'];

export default function StockistsPage({ onNavigate }) {
  const [regionFilter, setRegionFilter] = useState('ALL');

  const visibleStockists = useMemo(() => {
    if (regionFilter === 'ALL') return STOCKISTS;
    return STOCKISTS.filter((s) => s.region === regionFilter);
  }, [regionFilter]);

  return (
    <div className="page-view">
      {/* Indigo Pop-Art Banner */}
      <section className="page-banner banner-indigo">
        <div className="banner-inner">
          <div className="banner-emblem-row">
            <RosetteIcon size={44} />
          </div>
          <p className="banner-eyebrow">DISPENSARIES · LOUNGES · DIRECT</p>
          <h1 className="banner-title">WHERE TO FIND US</h1>
          <div className="hero-double-rule" aria-hidden="true" />
          <p className="banner-sub">
            Visit an authorized BABAJI KI BOOTI studio or order directly online
            with discreet 21+ courier dispatch.
          </p>
        </div>
      </section>

      {/* Region Filter Bar */}
      <section className="shop-toolbar">
        <div className="psf-filter-row" role="tablist" aria-label="Regions">
          {FILTER_REGIONS.map((code) => (
            <button
              key={code}
              type="button"
              role="tab"
              aria-selected={regionFilter === code}
              className={`psf-filter-btn ${
                regionFilter === code ? 'is-active' : ''
              }`}
              onClick={() => setRegionFilter(code)}
            >
              {code === 'ALL' ? 'ALL LOCATIONS' : `REGION: ${code}`}
            </button>
          ))}
        </div>

        <button
          type="button"
          className="psf-btn psf-btn-dark"
          onClick={() => onNavigate('shop', 'all')}
        >
          <span>ORDER ONLINE</span>
          <span>→</span>
        </button>
      </section>

      {/* Hairline Stockists Grid */}
      <section className="stockists-grid">
        {visibleStockists.map((store) => (
          <article key={store.id} className="stockist-card">
            <div className="stockist-top">
              <span className="psf-tag">{store.region}</span>
              <span className="stockist-city">{store.city.toUpperCase()}</span>
            </div>
            <h3>{store.name}</h3>
            <p className="stockist-addr">{store.address}</p>
            <p className="stockist-hours">{store.hours}</p>

            <div className="stockist-lines">
              {store.lines.map((line) => (
                <span key={line} className="stockist-chip">
                  {line}
                </span>
              ))}
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
