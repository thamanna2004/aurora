import React from 'react';

export default function SectionHeader({
  index,
  eyebrow,
  title,
  titleAccent,
  titleAccentScript = false,
  description,
  align = 'center',
  dark = false,
  className = '',
}) {
  const alignClass =
    align === 'left'
      ? 'text-left items-start'
      : align === 'right'
        ? 'text-right items-end'
        : 'text-center items-center';

  const eyebrowColor = dark ? 'text-luxury-gold' : 'text-aurora-rose';
  const titleColor = dark ? 'text-white' : 'text-celestial-deep';
  const descColor = dark ? 'text-luxury-slate-light/90' : 'text-luxury-slate';

  return (
    <header className={`flex flex-col gap-4 reveal ${alignClass} ${className}`}>
      {index && (
        <span
          className={`font-display text-6xl sm:text-7xl font-extrabold leading-none opacity-[0.07] ${dark ? 'text-white' : 'text-celestial-deep'} -mb-2`}
          aria-hidden
        >
          {index}
        </span>
      )}
      {eyebrow && <span className={`section-eyebrow ${eyebrowColor}`}>{eyebrow}</span>}
      <h2 className={`type-section ${titleColor}`}>
        {title}
        {titleAccent && (
          <>
            <br />
            <span
              className={
                titleAccentScript
                  ? 'type-hero-accent text-luxury-gold normal-case tracking-normal block mt-1'
                  : 'text-luxury-gold'
              }
            >
              {titleAccent}
            </span>
          </>
        )}
      </h2>
      {description && (
        <p className={`type-body max-w-lg ${descColor} ${align === 'center' ? 'mx-auto' : ''}`}>
          {description}
        </p>
      )}
      <div className={`reveal-line rule-gold mt-2 ${align === 'center' ? 'mx-auto' : ''}`} />
    </header>
  );
}
