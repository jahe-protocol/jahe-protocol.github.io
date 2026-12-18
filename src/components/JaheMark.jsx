import React from 'react';

/**
 * JAHE — Golden-Ratio Architectural Monogram
 * Features laser-cut golden-ratio gaps (S2=12.40), 0.618 horizon crossbar,
 * and thick-to-thin optical blade contrast (S1=20.06 / S3=7.66, slope ±1/φ).
 */
export default function JaheMark({ className = 'w-8 h-6' }) {
  return (
    <svg
      viewBox="110 88 378 238"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <g transform="translate(1.2, 0)" fill="currentColor">
        {/* Top precision beam split by A apex */}
        <polygon points="124.73,123.63 268.76,123.63 264.02,131.29 120.00,131.29" />
        <polygon points="333.30,123.63 442.81,123.63 447.54,131.29 338.04,131.29" />

        {/* Mid horizon beam at 0.618 height */}
        <polygon points="117.63,228.68 345.49,228.68 350.22,236.34 122.37,236.34" />
        <polygon points="398.23,228.68 455.21,228.68 459.94,236.34 402.96,236.34" />

        {/* Left wing blade J */}
        <polygon points="130.03,248.74 153.61,248.74 179.81,291.13 172.52,317.49" />

        {/* Center ascending blade A-left */}
        <polygon points="301.03,95.00 293.74,121.36 172.52,317.49 179.81,291.13" />

        {/* Right primary strut A-right + bottom E extension */}
        <polygon points="301.03,95.00 428.51,301.26 404.93,301.26 293.74,121.36" />
        <polygon points="404.93,293.60 475.27,293.60 480.00,301.26 404.93,301.26" />
      </g>
    </svg>
  );
}
