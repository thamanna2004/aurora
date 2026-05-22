import React from 'react';

const SIZES = {
  nav: 'aurora-logo--nav',
  navCompact: 'aurora-logo--nav-compact',
  footer: 'aurora-logo--footer',
  intro: 'aurora-logo--intro',
};

/**
 * Official Aurora Hotels International logo (white on black artwork).
 * On dark UI: default. On light backgrounds: tone="light" uses blend so black drops out.
 */
export default function AuroraLogo({
  className = '',
  size = 'nav',
  tone = 'dark',
  priority = false,
}) {
  const sizeClass = SIZES[size] || SIZES.nav;

  return (
    <img
      src="/aurora-logo.png"
      alt="Aurora Hotels International"
      width={280}
      height={80}
      className={`aurora-logo ${sizeClass} ${tone === 'light' ? 'aurora-logo--on-light' : ''} ${className}`.trim()}
      decoding="async"
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
    />
  );
}
