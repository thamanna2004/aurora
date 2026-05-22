import React, { useState } from 'react';
import SectionHeader from '../ui/SectionHeader';

const EMOTIONS = [
  {
    id: 'luxury',
    theme: 'Luxury living',
    headline: 'Live beautifully',
    line: 'Every texture, scent, and silence chosen to slow time.',
    image:
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1600&q=85',
    span: 'lg:col-span-7 lg:row-span-2',
    tall: true,
  },
  {
    id: 'hospitality',
    theme: 'Hospitality experience',
    headline: 'Held, not hosted',
    line: 'Service that anticipates before you ask—warm, never performative.',
    image:
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=85',
    span: 'lg:col-span-5 lg:row-span-1',
    tall: false,
  },
  {
    id: 'atmosphere',
    theme: 'Atmosphere',
    headline: 'Light & shadow',
    line: 'Golden hour in the lobby. Candlelight at the bar. The hush before dawn.',
    image:
      'https://images.unsplash.com/photo-1611892440504-42a796e24f32?auto=format&fit=crop&w=1200&q=85',
    span: 'lg:col-span-5 lg:row-span-1',
    tall: false,
  },
  {
    id: 'community',
    theme: 'Community',
    headline: 'Belong somewhere',
    line: 'Shared tables, local makers, neighbours who become part of your story.',
    image:
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3b4?auto=format&fit=crop&w=1400&q=85',
    span: 'lg:col-span-7 lg:row-span-1',
    tall: false,
  },
  {
    id: 'travel',
    theme: 'Travel emotion',
    headline: 'Depart transformed',
    line: 'You leave with more than memories—a feeling that lingers long after checkout.',
    image:
      'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1600&q=85',
    span: 'lg:col-span-12 lg:row-span-1',
    tall: false,
    wide: true,
  },
];

export default function LifestyleCultureSection() {
  const [activeId, setActiveId] = useState('luxury');

  return (
    <section id="lifestyle" className="section-enter lifestyle-section relative overflow-hidden bg-luxury-cream">
      <div className="relative min-h-[70vh] md:min-h-[85vh] flex items-end overflow-hidden bg-celestial-deep text-white">
        <img
          src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1920&q=85"
          alt=""
          className="absolute inset-0 w-full h-full object-cover scale-105 animate-slow-zoom"
          aria-hidden
        />
        <div className="absolute inset-0 video-overlay-gradient" />
        <div className="film-grain" aria-hidden />

        <div className="container-editorial relative z-10 pb-16 md:pb-24 pt-32 w-full">
          <p className="lifestyle-type-ghost reveal mouse-shift-soft" data-parallax="0.22" aria-hidden>
            Lifestyle
          </p>
          <div className="reveal relative z-10 max-w-5xl">
            <span className="section-eyebrow text-luxury-gold block mb-6">Lifestyle & Culture</span>
            <h2 className="lifestyle-type-stack">
              <span className="lifestyle-type-stack__line type-hero-accent text-luxury-gold block">
                Feel the
              </span>
              <span className="lifestyle-type-stack__line type-hero-xl text-white block -mt-2">
                Atmosphere
              </span>
            </h2>
            <p className="type-body text-luxury-cream/70 max-w-lg mt-8 text-lg">
              Aurora is not a place you pass through—it is a mood you carry. Five emotions define
              every stay.
            </p>
          </div>
        </div>
      </div>

      <div className="section-pad">
        <div className="container-editorial mb-12 md:mb-16">
          <SectionHeader
            index="04"
            eyebrow="The Aurora feeling"
            title="Five emotions,"
            titleAccent="one journey"
            align="left"
            className="!items-start !text-left"
          />
        </div>

        <div className="container-editorial">
          <div
            className="lifestyle-emotion-nav reveal flex flex-wrap gap-2 mb-8 md:mb-10"
            role="tablist"
            aria-label="Lifestyle themes"
          >
            {EMOTIONS.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={activeId === item.id}
                onClick={() => setActiveId(item.id)}
                className={`lifestyle-emotion-tab type-display-sm px-4 py-2 rounded-full border transition-all duration-500 ${
                  activeId === item.id
                    ? 'bg-celestial-deep text-luxury-gold border-celestial-deep'
                    : 'bg-white border-luxury-sand text-luxury-slate hover:border-luxury-gold/40'
                }`}
              >
                {item.theme}
              </button>
            ))}
          </div>

          <div className="lifestyle-bento grid grid-cols-1 lg:grid-cols-12 gap-3 md:gap-4 auto-rows-[minmax(220px,auto)] lg:auto-rows-[200px]">
            {EMOTIONS.map((item, idx) => {
              const isActive = activeId === item.id;
              return (
                <article
                  key={item.id}
                  role="button"
                  tabIndex={0}
                  onMouseEnter={() => setActiveId(item.id)}
                  onFocus={() => setActiveId(item.id)}
                  onClick={() => setActiveId(item.id)}
                  onKeyDown={(e) => e.key === 'Enter' && setActiveId(item.id)}
                  className={`lifestyle-panel reveal ${item.span} ${
                    item.wide ? 'min-h-[280px]' : item.tall ? 'min-h-[320px] lg:min-h-0' : 'min-h-[240px]'
                  } ${isActive ? 'lifestyle-panel--active' : 'lifestyle-panel--idle'} ${
                    idx % 2 ? 'reveal-delay-2' : ''
                  }`}
                >
                  <img src={item.image} alt={item.headline} className="lifestyle-panel__img" loading="lazy" />
                  <div className="lifestyle-panel__overlay" />
                  <div className="lifestyle-panel__content">
                    <span className="lifestyle-panel__ghost" aria-hidden>
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="section-eyebrow text-luxury-gold">{item.theme}</span>
                    <h3 className="lifestyle-panel__headline">{item.headline}</h3>
                    <p className="lifestyle-panel__line type-quote text-sm text-white/80 mt-2 max-w-sm">
                      {item.line}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
