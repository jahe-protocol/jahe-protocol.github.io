import React from 'react';

/**
 * SSR/SSG-safe wrapper ensuring full immediate visibility in prerendered HTML
 * for search engines, AI crawlers, and zero-CLS first paint.
 */
export default function Reveal({ children, className = '' }) {
  return <div className={className}>{children}</div>;
}
