import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowUpRight, Bed, UtensilsCrossed, Sparkles, Compass, Map } from 'lucide-react';
import SectionHeader from '../ui/SectionHeader';
import { scrollToTarget } from '../../lib/lenis';

const CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'rooms', label: 'Rooms' },
  { id: 'dining', label: 'Dining' },
  { id: 'wellness', label: 'Wellness' },
  { id: 'lifestyle', label: 'Lifestyle' },
  { id: 'experiences', label: 'Experiences' },
];

const EXPERIENCES = [
  {
    id: 'rooms',
    title: 'Rooms',
    headline: 'Singular suites & lofts',
    description:
      'Hand-finished interiors, premium bedding, and smart in-room technology—every space designed as a private editorial.',
    image:
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1400&q=85',
    icon: Bed,
    span: 'md:col-span-7 md:row-span-2',
    minH: 'min-h-[320px] md:min-h-0',
    link: '/suites',
    cta: 'View rooms',
  },
  {
    id: 'dining',
    title: 'Dining',
    headline: 'Glass-atrium gastronomy',
    description:
      'Michelin-inspired tasting menus, communal chef tables, and locally sourced wine programs beneath panoramic skylights.',
    image:
      'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=85',
    icon: UtensilsCrossed,
    span: 'md:col-span-5 md:row-span-1',
    minH: 'min-h-[240px]',
    link: '#booking-section',
    cta: 'Reserve a table',
  },
  {
    id: 'wellness',
    title: 'Wellness',
    headline: 'Sanctuary & thermal ritual',
    description:
      'Organic spa therapies, heated mineral pools, and meditation decks—restoration choreographed around your rhythm.',
    image:
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=85',
    icon: Sparkles,
    span: 'md:col-span-5 md:row-span-1',
    minH: 'min-h-[240px]',
    link: '#booking-section',
    cta: 'Book wellness',
  },
  {
    id: 'lifestyle',
    title: 'Lifestyle',
    headline: 'Your stay, curated',
    description:
      'Mobile concierge, neighbourhood guides, and maker workshops—live the city through Aurora’s local lens.',
    image:
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3b4?auto=format&fit=crop&w=1200&q=85',
    icon: Compass,
    span: 'md:col-span-4 md:row-span-1',
    minH: 'min-h-[240px]',
    link: '#community',
    cta: 'Explore lifestyle',
  },
  {
    id: 'experiences',
    title: 'Experiences',
    headline: 'Moments that linger',
    description:
      'Private gallery tours, arctic safaris, rooftop jazz, and seasonal pop-ups—crafted for the curious traveler.',
    image:
      'https://images.unsplash.com/photo-1531846802906-415619902686?auto=format&fit=crop&w=1400&q=85',
    icon: Map,
    span: 'md:col-span-8 md:row-span-1',
    minH: 'min-h-[260px]',
    link: '#booking-section',
    cta: 'Plan experience',
  },
];

export default function HotelExperienceSection() {
  const navigate = useNavigate();
  const [active, setActive] = useState('all');

  const handleNavigate = (link) => {
    if (link.startsWith('/')) {
      navigate(link);
    } else {
      const el = document.querySelector(link);
      if (el) scrollToTarget(el, { offset: -88 });
    }
  };

  return (
    <section id="experiences" className="section-enter section-pad bg-luxury-cream relative overflow-hidden">
      <div className="container-editorial relative z-10">
        <SectionHeader
          index="05"
          eyebrow="Hotel Experience"
          title="Curated worlds"
          titleAccent="within every stay"
          description="Rooms, dining, wellness, lifestyle, and experiences—woven into one seamless Aurora journey."
          align="left"
          className="mb-10 md:mb-14 !items-start !text-left"
        />

        {/* Category filter */}
        <div
          className="reveal flex flex-wrap gap-2 md:gap-3 mb-8 md:mb-12"
          role="tablist"
          aria-label="Experience categories"
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={active === cat.id}
              onClick={() => setActive(cat.id)}
              className={`experience-tab type-display-sm px-4 py-2.5 rounded-full border transition-all duration-500 ${
                active === cat.id
                  ? 'experience-tab--active bg-celestial-deep text-luxury-gold border-celestial-deep'
                  : 'bg-white/80 text-luxury-slate border-luxury-sand hover:border-luxury-gold/50 hover:text-celestial-deep'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Bento grid */}
        <div className="experience-bento grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 auto-rows-[minmax(200px,auto)] md:auto-rows-[220px]">
          {EXPERIENCES.map((item, idx) => {
            const Icon = item.icon;
            const isActive = active === 'all' || active === item.id;
            const isSpotlight = active === item.id;

            return (
              <article
                key={item.id}
                role="button"
                tabIndex={0}
                onClick={() => handleNavigate(item.link)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleNavigate(item.link);
                  }
                }}
                className={`experience-card reveal ${item.span} ${item.minH} ${
                  isActive ? '' : 'experience-card--dimmed'
                } ${isSpotlight ? 'experience-card--spotlight' : ''} ${
                  idx % 2 ? 'reveal-delay-2' : idx % 3 ? 'reveal-delay-1' : ''
                }`}
                aria-label={`${item.title}: ${item.headline}`}
              >
                <img
                  src={item.image}
                  alt={item.headline}
                  className="experience-card__img"
                  loading="lazy"
                />
                <div className="experience-card__overlay" aria-hidden />
                <div className="experience-card__shine" aria-hidden />

                <div className="experience-card__content">
                  <div className="experience-card__top">
                    <span className="experience-card__icon">
                      <Icon size={16} strokeWidth={1.25} />
                    </span>
                    <span className="section-eyebrow text-luxury-gold">{item.title}</span>
                  </div>

                  <div className="experience-card__body">
                    <h3 className="experience-card__headline">{item.headline}</h3>
                    <p className="experience-card__desc type-quote text-sm text-white/80 mt-2 max-w-md">
                      {item.description}
                    </p>
                    <span className="experience-card__cta type-display-sm text-luxury-gold mt-4 inline-flex items-center gap-2">
                      {item.cta}
                      <ArrowUpRight size={14} className="experience-card__arrow" />
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
