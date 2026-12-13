import React, { useState } from 'react';
import { RosetteIcon, LeafEmblem } from '../components/PopArtIcons';

export default function AboutPage({ onNavigate }) {
  const [sent, setSent] = useState(false);

  return (
    <div className="page-view">
      {/* Crimson + Marigold Manifesto Banner */}
      <section className="page-banner banner-crimson">
        <div className="banner-inner">
          <div className="banner-emblem-row">
            <RosetteIcon size={40} />
            <LeafEmblem size={44} />
            <RosetteIcon size={40} />
          </div>
          <p className="banner-eyebrow">OUR STORY · BORN UNDER THE SUN</p>
          <h1 className="banner-title">BABAJI KI BOOTI</h1>
          <div className="hero-double-rule" aria-hidden="true" />
          <p className="banner-sub">
            Bold Indian folk spirit meets disciplined greenhouse agriculture and
            precision smoking hardware.
          </p>
        </div>
      </section>

      {/* 50/50 Editorial Manifesto */}
      <section className="psf-split psf-bg-indigo">
        <div className="psf-split-copy">
          <span className="psf-eyebrow-light">THE ETHOS</span>
          <h2 className="psf-split-title">NO SHORTCUTS. NO BLEACH.</h2>
          <p className="psf-split-text">
            We built BABAJI KI BOOTI because cannabis culture deserved better
            than sterile corporate packaging or disposable plastic accessories.
            Every bud is sun-grown in living soil, every rolling paper is raw
            unbleached hemp, and every grinder, lighter, and walnut tray is
            built to last for years.
          </p>
          <button
            type="button"
            className="psf-btn psf-btn-yellow"
            onClick={() => onNavigate('ritual')}
          >
            <span>READ THE RITUAL GUIDE</span>
            <span>→</span>
          </button>
        </div>
        <div className="psf-split-media">
          <img src="/images/tray.jpg" alt="Walnut Tray Craftsmanship" />
        </div>
      </section>

      {/* 3 Bold Pop-Art Value Blocks */}
      <section className="about-values">
        <div className="value-block value-teal">
          <span className="value-num">01</span>
          <h3>SUNLIT GREENHOUSE</h3>
          <p>
            Full-spectrum natural light, zero synthetic sprays, and patient
            28-day cold curing for authentic aroma.
          </p>
        </div>
        <div className="value-block value-yellow">
          <span className="value-num">02</span>
          <h3>UNREFINED HEMP</h3>
          <p>
            12.5 gsm unbleached organic fibers with natural acacia gum so you
            taste the plant, never the paper.
          </p>
        </div>
        <div className="value-block value-crimson">
          <span className="value-num">03</span>
          <h3>HONEST HARDWARE</h3>
          <p>
            CNC 7075 aluminum grinders, refillable brass lighters, and FSC
            American walnut rolling trays.
          </p>
        </div>
      </section>

      {/* Contact / Wholesale Inquiry Split */}
      <section className="psf-prefooter">
        <div className="psf-subscribe">
          <h3>WRITE TO THE GREENHOUSE</h3>
          <p>
            Stockist inquiries, wholesale collaborations, or questions about our
            harvests and hardware.
          </p>

          {sent ? (
            <p className="psf-sub-thanks">
              MESSAGE RECEIVED — OUR TEAM WILL REPLY WITHIN 24 HOURS.
            </p>
          ) : (
            <form
              className="psf-sub-form"
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
            >
              <div className="psf-input-grid">
                <input type="text" placeholder="Your Name" required />
                <input type="email" placeholder="Email Address" required />
                <input type="text" placeholder="City / Region" required />
                <input type="text" placeholder="Topic (Wholesale / General)" required />
              </div>
              <button type="submit" className="psf-btn psf-btn-dark">
                <span>SEND MESSAGE</span>
                <span>→</span>
              </button>
            </form>
          )}
        </div>

        <div className="psf-where">
          <h3>STRICTLY 21+</h3>
          <p>
            All BABAJI KI BOOTI products are intended exclusively for legal
            adults aged 21 and older. We advocate mindful, responsible
            enjoyment.
          </p>
          <button
            type="button"
            className="psf-btn psf-btn-yellow psf-btn-full"
            onClick={() => onNavigate('stockists')}
          >
            <span>FIND A STOCKIST</span>
            <span>→</span>
          </button>
        </div>
      </section>
    </div>
  );
}
