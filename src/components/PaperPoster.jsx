import React from 'react';
import { RosetteIcon, LeafEmblem } from './PopArtIcons';

/**
 * Vintage Indian Pop-Art / "Jadi Buti" Rolling Paper Poster
 * Uses the user's uploaded unbleached hemp cone image blended seamlessly
 * onto a screen-printed cream & marigold truck-art poster composition.
 */
export default function PaperPoster({ compact = false }) {
  return (
    <div className={`paper-poster ${compact ? 'paper-poster-compact' : ''}`}>
      <div className="poster-frame">
        {/* Corner Rosettes */}
        <RosetteIcon size={34} className="poster-rosette pr-tl" />
        <RosetteIcon size={34} className="poster-rosette pr-tr" />
        <RosetteIcon size={34} className="poster-rosette pr-bl" />
        <RosetteIcon size={34} className="poster-rosette pr-br" />

        <div className="poster-top-band">
          <span>NO. 01 · UNBLEACHED HEMP</span>
          <span>12.5 GSM</span>
        </div>

        <h3 className="poster-headline">RAW PAPER</h3>
        <div className="poster-rule" aria-hidden="true" />

        {/* Centerpiece: Uploaded cone photo arranged as a bold graphic poster print */}
        <div className="poster-stage">
          <LeafEmblem size={62} className="poster-leaf pl-left" />
          <LeafEmblem size={62} className="poster-leaf pl-right" />

          <img
            src="/images/paper-poster-joint.png"
            alt="Unbleached Hemp Pre-Rolled Cone"
            className="poster-joint poster-joint-top"
          />
          <img
            src="/images/paper-poster-joint.png"
            alt="Unbleached Hemp Rolling Paper Cone"
            className="poster-joint poster-joint-main"
          />
          <img
            src="/images/paper-poster-joint.png"
            alt="Natural Acacia Gum Hemp Roll"
            className="poster-joint poster-joint-bottom"
          />
        </div>

        <div className="poster-rule" aria-hidden="true" />
        <div className="poster-bottom-band">
          <span>BABAJI KI BOOTI</span>
          <span>ZERO BLEACH · PURE HEMP</span>
        </div>
      </div>
    </div>
  );
}
