import React from 'react';
import { RITUAL_STEPS } from '../data/pagesData';
import { PRODUCTS } from '../data/products';
import { RosetteIcon, LeafEmblem } from '../components/PopArtIcons';
import PaperPoster from '../components/PaperPoster';

export default function RitualPage({ onNavigate, onAddToCart }) {
  const addFullKit = () => {
    PRODUCTS.forEach((p) => onAddToCart(p, 1));
  };

  return (
    <div className="page-view">
      {/* Peacock Teal Banner */}
      <section className="page-banner banner-teal">
        <div className="banner-inner">
          <div className="banner-emblem-row">
            <LeafEmblem size={36} />
            <RosetteIcon size={44} />
            <LeafEmblem size={36} />
          </div>
          <p className="banner-eyebrow">FOUR STEPS TO A CLEANER SESSION</p>
          <h1 className="banner-title">THE RITUAL GUIDE</h1>
          <div className="hero-double-rule" aria-hidden="true" />
          <p className="banner-sub">
            How sun-grown flower, diamond-cut grinding, unbleached hemp paper,
            walnut trays, and clean ignition come together.
          </p>
        </div>
      </section>

      {/* Alternating 50/50 Color-Block Ritual Chapters */}
      {RITUAL_STEPS.map((item, idx) => {
        const bgClass =
          item.theme === 'crimson'
            ? 'psf-bg-crimson'
            : item.theme === 'indigo'
            ? 'psf-bg-indigo'
            : 'psf-bg-teal';

        return (
          <section
            key={item.step}
            className={`psf-split ${
              idx % 2 === 1 ? 'psf-split-reverse' : ''
            } ${bgClass}`}
          >
            <div
              className={`psf-split-media ${
                item.category === 'rolling-papers' ? 'psf-split-poster' : ''
              }`}
            >
              {item.category === 'rolling-papers' ? (
                <PaperPoster />
              ) : (
                <img src={item.image} alt={item.title} loading="lazy" />
              )}
            </div>
            <div className="psf-split-copy">
              <span className="psf-eyebrow-light">STEP {item.step}</span>
              <h2 className="psf-split-title">{item.title}</h2>
              <p className="psf-split-text">{item.copy}</p>
              <p className="ritual-tip">PRO TIP: {item.tip}</p>
              <button
                type="button"
                className="psf-btn psf-btn-yellow"
                onClick={() => onNavigate('shop', item.category)}
              >
                <span>SHOP THIS STEP</span>
                <span>→</span>
              </button>
            </div>
          </section>
        );
      })}

      {/* Bottom Bundle Callout */}
      <section className="bundle-strip">
        <div>
          <span className="bundle-eyebrow">READY FOR THE FULL RITUAL?</span>
          <h2>OWN ALL FIVE SIGNATURE PIECES</h2>
          <p>
            Every tool featured in this guide — flower, papers, lighter,
            grinder, and walnut tray.
          </p>
        </div>
        <button
          type="button"
          className="psf-btn psf-btn-dark"
          onClick={addFullKit}
        >
          <span>ADD COMPLETE KIT — $230</span>
          <span>→</span>
        </button>
      </section>
    </div>
  );
}
