import React from 'react';

/**
 * Crisp flat Indian truck-art 8-petal marigold/lotus rosette SVG
 * matching the Jadi Buti palette (#ffdd1a, #e61e37, #00a896, #283384).
 */
export function RosetteIcon({ size = 44, className = '' }) {
  const petals = [0, 45, 90, 135, 180, 225, 270, 315];
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={className}
      aria-hidden="true"
    >
      {petals.map((deg, idx) => (
        <g key={deg} transform={`rotate(${deg} 50 50)`}>
          <polygon points="41,30 50,6 59,30" fill="#ffdd1a" />
          <polygon
            points="44,31 50,13 56,31"
            fill={idx % 2 === 0 ? '#e61e37' : '#00a896'}
          />
        </g>
      ))}
      <circle cx="50" cy="50" r="22" fill="#00a896" />
      <circle cx="50" cy="50" r="14" fill="#e61e37" />
      <circle cx="50" cy="50" r="7" fill="#ffdd1a" />
      <circle cx="50" cy="50" r="3" fill="#283384" />
    </svg>
  );
}

/**
 * Crisp two-tone flat geometric 7-point cannabis leaf SVG (#76e035 / #00b84c).
 */
export function LeafEmblem({ size = 40, className = '' }) {
  const blades = [
    { rot: 0, scaleY: 1.0 },
    { rot: 30, scaleY: 0.85 },
    { rot: -30, scaleY: 0.85 },
    { rot: 62, scaleY: 0.64 },
    { rot: -62, scaleY: 0.64 },
    { rot: 92, scaleY: 0.42 },
    { rot: -92, scaleY: 0.42 },
  ];
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={className}
      aria-hidden="true"
    >
      <g transform="translate(50,76)">
        {blades.map((b) => (
          <g
            key={b.rot}
            transform={`rotate(${b.rot}) scale(1, ${b.scaleY})`}
          >
            <polygon points="0,0 -8,-30 0,-66" fill="#76e035" />
            <polygon points="0,0 0,-66 8,-30" fill="#00b84c" />
          </g>
        ))}
        <rect x="-1.5" y="0" width="3" height="16" fill="#00b84c" />
      </g>
    </svg>
  );
}
