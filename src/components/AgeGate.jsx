import React, { useState } from 'react';

const REGIONS = ['IN', 'US', 'CA', 'UK', 'EU', 'INT'];

export default function AgeGate({ onVerify, exiting }) {
  const [region, setRegion] = useState('IN');
  const [answer, setAnswer] = useState(null);
  const [agreed, setAgreed] = useState(true);
  const [denied, setDenied] = useState(false);

  const handleProceed = () => {
    if (answer === 'no') {
      setDenied(true);
      return;
    }
    if (answer === 'yes' && agreed) {
      onVerify(region);
    }
  };

  return (
    <div
      id="agegate"
      className={`agegate ${exiting ? 'agegate-exiting' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Age Verification"
    >
      {/* Top hairline bar */}
      <div className="agegate-header">
        <div className="agegate-logo">BABAJI KI BOOTI</div>
        <div className="agegate-prompt">PLEASE VERIFY YOUR AGE · 21+ ONLY</div>
      </div>

      {/* 50/50 split grid */}
      <div className="agegate-grid">
        <div className="agegate-col">
          <span className="agegate-step">STEP ONE</span>
          <h2 className="agegate-heading">Confirm your Region</h2>

          <p className="agegate-label">Select Region</p>
          <div className="region-grid">
            {REGIONS.map((code) => (
              <button
                key={code}
                type="button"
                className={`tiny-button ${region === code ? 'is-selected' : ''}`}
                onClick={() => setRegion(code)}
              >
                {code}
              </button>
            ))}
          </div>

          <p className="agegate-footnote">
            Cannabis flower, unbleached rolling papers, lighters, grinders, and
            rolling trays — strictly for legal adult use.
          </p>
        </div>

        <div className="agegate-col agegate-col-right">
          <span className="agegate-step">STEP TWO</span>
          <h2 className="agegate-heading">Are you 21 years of age or older?</h2>

          {!denied ? (
            <>
              <div className="yesno-grid">
                <button
                  type="button"
                  className={`yesno-button ${answer === 'no' ? 'is-selected' : ''}`}
                  onClick={() => setAnswer('no')}
                >
                  NO
                </button>
                <button
                  type="button"
                  className={`yesno-button ${answer === 'yes' ? 'is-selected' : ''}`}
                  onClick={() => setAnswer('yes')}
                >
                  YES
                </button>
              </div>

              <label className="agegate-check">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                />
                <span>
                  I confirm I am 21+ and agree to the Terms of Use &amp; Privacy
                  Policy.
                </span>
              </label>
            </>
          ) : (
            <div className="agegate-denied">
              <p>
                You must be 21 years of age or older to enter BABAJI KI BOOTI.
              </p>
              <button
                type="button"
                className="tiny-button"
                onClick={() => {
                  setDenied(false);
                  setAnswer(null);
                }}
              >
                BACK
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Bottom proceed bar */}
      <div className="agegate-footer">
        <button
          type="button"
          className={`agegate-proceed ${
            answer === 'yes' && agreed ? 'is-ready' : ''
          }`}
          onClick={handleProceed}
          disabled={!answer || (answer === 'yes' && !agreed)}
        >
          <span>ENTER BABAJI KI BOOTI</span>
          <span className="arrow-glyph" aria-hidden="true">
            →
          </span>
        </button>
      </div>
    </div>
  );
}
