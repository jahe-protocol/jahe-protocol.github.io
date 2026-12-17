import React from 'react';

/**
 * JAHE — Geometric Monogram faithfully refined from the founder's handwritten signature.
 * Preserves the exact intertwined J · A · H · E topology:
 * - Top cantilevered bar (J / E cap)
 * - Continuous diagonal spine: left J-hook -> A apex -> right leg -> horizontal E-foot
 * - Horizon crossbar unifying the J-hook, A-bar, H-bridge, and E-mid bar
 */
export default function JaheMark({ className = 'w-8 h-6' }) {
  return (
    <svg
      viewBox="0 0 48 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* 1. Top cantilevered bar */}
      <path
        d="M8 7H34.5"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="square"
      />

      {/* 2. Core intertwined spine: left J-hook -> A apex -> right leg -> horizontal E-foot */}
      <path
        d="M9.5 19.5L14.5 29L21.5 7.5L29 29H40.5"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="square"
        strokeLinejoin="miter"
        strokeMiterlimit="8"
      />

      {/* 3. Horizon crossbar unifying J-hook, A, H & E */}
      <path
        d="M9.5 19.5H33.5"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="square"
      />
    </svg>
  );
}
