import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function EditorialButton({
  children,
  href,
  to,
  variant = 'primary',
  className = '',
  onClick,
  type = 'button',
}) {
  const base =
    'group inline-flex items-center gap-3 text-[10px] sm:text-xs tracking-[0.32em] uppercase font-semibold transition-all duration-500 ease-out';
  const variants = {
    primary:
      'bg-luxury-gold text-celestial-deep px-8 py-4 rounded-full hover:bg-luxury-gold-dark hover:gap-4 hover:shadow-[0_12px_40px_rgba(212,175,55,0.25)]',
    premium:
      'relative overflow-hidden bg-luxury-gold text-celestial-deep px-10 py-4 rounded-full font-bold shadow-[0_8px_32px_rgba(212,175,55,0.35)] hover:shadow-[0_16px_48px_rgba(212,175,55,0.45)] hover:scale-[1.03] active:scale-[0.98] before:absolute before:inset-0 before:bg-gradient-to-r before:from-white/25 before:to-transparent before:opacity-0 hover:before:opacity-100 before:transition-opacity',
    ghost:
      'text-white border border-white/25 bg-white/5 px-8 py-4 rounded-full hover:bg-white/12 hover:border-luxury-gold/50 backdrop-blur-md',
    outline:
      'text-celestial-deep border-b-2 border-luxury-gold pb-1 hover:text-aurora-rose hover:border-aurora-rose',
    dark: 'bg-white text-celestial-deep px-8 py-4 rounded-full hover:bg-luxury-cream',
  };

  const cls = `${base} ${variants[variant] || variants.primary} ${className}`;

  const inner = (
    <>
      <span>{children}</span>
      <ArrowRight
        size={14}
        className="transition-transform duration-500 group-hover:translate-x-1 shrink-0"
      />
    </>
  );

  if (to) {
    return (
      <Link to={to} className={cls}>
        {inner}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className={cls}>
        {inner}
      </a>
    );
  }
  return (
    <button type={type} onClick={onClick} className={cls}>
      {inner}
    </button>
  );
}
