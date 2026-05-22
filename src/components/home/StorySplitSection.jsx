import React, { useEffect, useRef, useState } from 'react';
import { Users, Palette, Heart, ArrowDown } from 'lucide-react';
import EditorialButton from '../ui/EditorialButton';

const STORY_VIDEO =
  'https://assets.mixkit.co/videos/preview/mixkit-people-having-dinner-in-a-restaurant-4442-large.mp4';
const STORY_IMAGE =
  'https://images.unsplash.com/photo-1520250497591-112f2f40a3b4?auto=format&fit=crop&w=1400&q=85';

const PILLARS = [
  { icon: Users, label: 'Community tables' },
  { icon: Palette, label: 'Local design' },
  { icon: Heart, label: 'Empathetic service' },
];

export default function StorySplitSection() {
  const sectionRef = useRef(null);
  const [mediaProgress, setMediaProgress] = useState(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setMediaProgress(1);
      return;
    }

    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.15;
      const end = vh * 0.55;
      const raw = 1 - (rect.top - start) / (end - start);
      setMediaProgress(Math.min(1, Math.max(0, raw)));
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const mediaTransform = `translate3d(0, ${(1 - mediaProgress) * 48}px, 0) scale(${0.94 + mediaProgress * 0.06})`;
  const clipInset = `${Math.max(0, (1 - mediaProgress) * 12)}%`;

  return (
    <section
      id="story"
      ref={sectionRef}
      className="section-enter story-split section-pad bg-celestial-night text-white relative overflow-hidden aurora-glow-container min-h-[90vh] lg:min-h-screen flex items-center"
    >
      <div className="container-editorial w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-0 lg:min-h-[75vh] items-center">
          {/* Editorial copy — left */}
          <div className="lg:pr-16 xl:pr-24 lg:py-12 order-2 lg:order-1">
            <span className="story-enter reveal section-eyebrow text-luxury-gold block mb-6">
              About Aurora
            </span>

            <p
              className="story-enter reveal font-display text-[clamp(3rem,8vw,6rem)] font-extrabold leading-[0.88] uppercase tracking-tight text-white/10 absolute -top-4 left-0 pointer-events-none select-none hidden lg:block"
              aria-hidden
            >
              03
            </p>

            <h2 className="story-enter reveal type-story-headline relative">
              Hotels with a{' '}
              <span className="type-hero-accent text-luxury-gold normal-case tracking-normal block mt-2">
                big heart
              </span>
            </h2>

            <div className="reveal-line rule-gold my-8 max-w-[5rem]" />

            <p className="story-enter reveal reveal-delay-1 type-body text-luxury-slate/95 text-lg leading-relaxed max-w-md">
              Our independent properties connect travelers to the daily rhythm of each
              destination—without compromising values, service, or style.
            </p>

            <blockquote className="story-enter reveal reveal-delay-2 mt-10 pl-6 border-l border-luxury-gold/40">
              <p className="type-quote text-white/90 text-xl md:text-2xl leading-snug">
                We are not just welcoming guests. We are inviting them into a living culture.
              </p>
            </blockquote>

            <p className="story-enter reveal reveal-delay-3 type-body text-luxury-slate/75 mt-8 max-w-md">
              The intimate spirit of a neighbourhood inn, elevated by operational excellence—and
              a community that gathers around shared passions.
            </p>

            <ul className="story-enter reveal reveal-delay-3 flex flex-wrap gap-6 mt-10">
              {PILLARS.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-2.5 type-display-sm text-luxury-cream/55">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/5">
                    <Icon size={14} className="text-luxury-gold" strokeWidth={1.25} />
                  </span>
                  {label}
                </li>
              ))}
            </ul>

            <div className="story-enter reveal reveal-delay-4 mt-12">
              <EditorialButton href="#community" variant="ghost">
                Continue reading
              </EditorialButton>
            </div>
          </div>

          {/* Cinematic media — right */}
          <div className="order-1 lg:order-2 lg:pl-8 xl:pl-16 reveal-scale">
            <div
              className="story-media-panel relative aspect-[4/5] lg:aspect-auto lg:min-h-[72vh]"
              style={{
                transform: mediaTransform,
                clipPath: `inset(${clipInset} 0 ${clipInset} 0 round 2px)`,
                transition: 'clip-path 0.1s linear',
              }}
            >
              <div className="absolute inset-0 split-panel-media h-full">
                <video className="cinematic-video" autoPlay muted loop playsInline poster={STORY_IMAGE}>
                  <source src={STORY_VIDEO} type="video/mp4" />
                </video>
                <img
                  src={STORY_IMAGE}
                  alt="Guests gathered in an Aurora lounge"
                  className="absolute inset-0 w-full h-full object-cover opacity-0"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-celestial-deep/90 via-celestial-deep/20 to-transparent" />
                <div className="film-grain" aria-hidden />
              </div>

              <div className="absolute top-6 right-6 glass-panel px-4 py-2 type-display-sm text-luxury-gold z-10">
                Community + Culture
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 z-10 bg-gradient-to-t from-celestial-deep to-transparent">
                <p className="type-quote text-white/95 text-lg md:text-xl">
                  Bringing travelers and neighbours to the same table.
                </p>
                <div className="flex items-center gap-2 mt-4 type-display-sm text-white/40">
                  <ArrowDown size={12} className="animate-float" />
                  <span>Watch the atmosphere</span>
                </div>
              </div>

              <div className="story-media-border absolute inset-3 md:inset-4 border border-white/10 pointer-events-none z-10" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
