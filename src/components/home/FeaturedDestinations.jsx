import React, { useRef, useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, MapPin, ArrowUpRight } from 'lucide-react';
import SectionHeader from '../ui/SectionHeader';
import EditorialButton from '../ui/EditorialButton';

const FALLBACK_DESTINATIONS = [
  {
    id: 'lofoten',
    name: 'Aurora Lofoten',
    city: 'Lofoten Islands',
    country: 'Norway',
    tagline: 'Arctic glass lodges beneath the northern sky',
    image:
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1400&q=85',
    priceFrom: 650,
    badge: 'Flagship',
  },
  {
    id: 'stockholm',
    name: 'Aurora Stockholm',
    city: 'Östermalm',
    country: 'Sweden',
    tagline: 'Heritage townhouse reborn as design hotel',
    image:
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1400&q=85',
    priceFrom: 420,
    badge: 'Urban',
  },
  {
    id: 'lisbon',
    name: 'Aurora Alfama',
    city: 'Lisbon',
    country: 'Portugal',
    tagline: 'Terracotta courtyards & Atlantic light',
    image:
      'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1400&q=85',
    priceFrom: 380,
    badge: 'Coastal',
  },
  {
    id: 'brooklyn',
    name: 'Aurora Williamsburg',
    city: 'Brooklyn',
    country: 'New York',
    tagline: 'Industrial loft luxury with rooftop culture',
    image:
      'https://images.unsplash.com/photo-1611892440504-42a796e24f32?auto=format&fit=crop&w=1400&q=85',
    priceFrom: 520,
    badge: 'Creative',
  },
  {
    id: 'kyoto',
    name: 'Aurora Gion',
    city: 'Kyoto',
    country: 'Japan',
    tagline: 'Zen gardens meet contemporary craft',
    image:
      'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1400&q=85',
    priceFrom: 490,
    badge: 'Serene',
  },
  {
    id: 'reykjavik',
    name: 'Aurora Harbour',
    city: 'Reykjavík',
    country: 'Iceland',
    tagline: 'Harbourfront suites & geothermal wellness',
    image:
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1400&q=85',
    priceFrom: 580,
    badge: 'Nordic',
  },
];

function mapRoomsToDestinations(rooms) {
  if (!rooms?.length) return FALLBACK_DESTINATIONS;
  const cities = ['Lofoten Islands', 'Stockholm', 'Lisbon', 'Brooklyn', 'Kyoto', 'Reykjavík'];
  const countries = ['Norway', 'Sweden', 'Portugal', 'USA', 'Japan', 'Iceland'];
  return rooms.map((room, i) => ({
    id: String(room.id),
    name: room.name,
    city: cities[i % cities.length],
    country: countries[i % countries.length],
    tagline: room.description?.slice(0, 72) + '…' || 'A singular Aurora property',
    image: room.image,
    priceFrom: room.price,
    badge: room.category?.split(' ')[0] || 'Featured',
  }));
}

export default function FeaturedDestinations({ rooms = [] }) {
  const navigate = useNavigate();
  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const destinations = mapRoomsToDestinations(rooms);

  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    setCanScrollLeft(scrollLeft > 8);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 8);

    const cards = el.querySelectorAll('[data-destination-card]');
    if (!cards.length) return;
    const center = scrollLeft + clientWidth / 2;
    let closest = 0;
    let minDist = Infinity;
    cards.forEach((card, i) => {
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const dist = Math.abs(center - cardCenter);
      if (dist < minDist) {
        minDist = dist;
        closest = i;
      }
    });
    setActiveIndex(closest);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    updateScrollState();
    el.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState);
    return () => {
      el.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, [updateScrollState, destinations.length]);

  const scrollToIndex = (index) => {
    const el = trackRef.current;
    const card = el?.querySelectorAll('[data-destination-card]')[index];
    if (!card || !el) return;
    const offset = card.offsetLeft - (el.clientWidth - card.offsetWidth) / 2;
    el.scrollTo({ left: offset, behavior: 'smooth' });
  };

  const scrollByDirection = (dir) => {
    const next = Math.max(0, Math.min(destinations.length - 1, activeIndex + dir));
    scrollToIndex(next);
  };

  return (
    <section
      id="destinations"
      className="section-enter destinations-section section-pad bg-celestial-deep text-white overflow-hidden relative"
    >
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_80%_0%,rgba(212,175,55,0.08),transparent)] pointer-events-none"
        data-parallax="0.18"
        aria-hidden
      />

      <div className="container-editorial relative z-10 mb-10 md:mb-14">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          <SectionHeader
            index="02"
            eyebrow="Featured Hotels"
            title="Destinations"
            titleAccent="worth the journey"
            description="Handpicked Aurora properties—each a distinct chapter in our global collection."
            dark
            align="left"
            className="!items-start !text-left mb-0"
          />
          <div className="flex items-center gap-4 shrink-0 reveal">
            <div className="hidden sm:flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollByDirection(-1)}
                disabled={!canScrollLeft}
                className="destinations-nav-btn"
                aria-label="Previous destination"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                type="button"
                onClick={() => scrollByDirection(1)}
                disabled={!canScrollRight}
                className="destinations-nav-btn"
                aria-label="Next destination"
              >
                <ChevronRight size={20} />
              </button>
            </div>
            <EditorialButton to="/suites" variant="ghost">
              All properties
            </EditorialButton>
          </div>
        </div>
      </div>

      {/* Carousel track */}
      <div className="relative z-10 reveal-scale">
        <div
          ref={trackRef}
          className="destinations-track"
          role="region"
          aria-label="Featured hotel destinations"
          aria-roledescription="carousel"
        >
          {destinations.map((dest, index) => {
            const isActive = index === activeIndex;
            return (
              <article
                key={dest.id}
                data-destination-card
                role="group"
                aria-roledescription="slide"
                aria-label={`${dest.name}, ${dest.city}`}
                tabIndex={0}
                onClick={() => navigate('/suites')}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    navigate('/suites');
                  }
                }}
                className={`destination-card ${isActive ? 'destination-card--active' : ''}`}
              >
                <img src={dest.image} alt={dest.name} className="destination-card__image" loading="lazy" />
                <div className="destination-card__overlay" />
                <div className="destination-card__frame" aria-hidden />

                <span className="destination-card__badge section-eyebrow">{dest.badge}</span>

                <div className="destination-card__content">
                  <div className="flex items-center gap-2 text-luxury-gold/90 mb-3">
                    <MapPin size={12} strokeWidth={1.5} />
                    <span className="type-display-sm">
                      {dest.city}, {dest.country}
                    </span>
                  </div>
                  <h3 className="destination-card__title">{dest.name}</h3>
                  <p className="destination-card__tagline type-quote text-sm text-white/75 mt-2">
                    {dest.tagline}
                  </p>
                  <div className="destination-card__footer mt-6 flex items-end justify-between gap-4">
                    <div>
                      <span className="type-display-sm text-white/40 block">From</span>
                      <span className="font-display text-2xl text-luxury-gold font-bold">
                        ${dest.priceFrom}
                        <span className="text-sm text-white/50 font-normal"> / night</span>
                      </span>
                    </div>
                    <span className="destination-card__link type-display-sm inline-flex items-center gap-1.5 text-luxury-gold">
                      Discover
                      <ArrowUpRight size={14} />
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Progress bar */}
        <div className="container-editorial mt-8 md:mt-10">
          <div className="destinations-progress" role="tablist" aria-label="Destination slides">
            {destinations.map((dest, i) => (
              <button
                key={dest.id}
                type="button"
                role="tab"
                aria-selected={i === activeIndex}
                aria-label={`Go to ${dest.name}`}
                onClick={() => scrollToIndex(i)}
                className={`destinations-progress__dot ${i === activeIndex ? 'destinations-progress__dot--active' : ''}`}
              />
            ))}
          </div>
          <p className="type-display-sm text-white/30 mt-4 text-center sm:text-left">
            {String(activeIndex + 1).padStart(2, '0')} — {String(destinations.length).padStart(2, '0')}
          </p>
        </div>
      </div>
    </section>
  );
}
