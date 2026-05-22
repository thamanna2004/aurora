import React, { lazy, Suspense, memo, useMemo, useState } from 'react';
import { useParallax } from '../../hooks/useParallax';
import { useHeroEntrance } from '../../hooks/useHeroEntrance';
import { useGsapHero } from '../../hooks/useGsapHero';
import { useTranslation } from '../../context/LocaleContext';
import EditorialButton from '../ui/EditorialButton';

const DepthAmbient = lazy(() => import('../motion/DepthAmbient'));

const HERO_VIDEO =
  'https://assets.mixkit.co/videos/preview/mixkit-elegant-hotel-lobby-with-chandeliers-4305-large.mp4';
const HERO_POSTER =
  'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1920&q=85';
const HERO_STILL =
  'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1920&q=80';

function CinematicHero({ introReady = true }) {
  const { t, isRtl } = useTranslation();
  const parallaxY = useParallax(0.45);
  const entered = useHeroEntrance(introReady, 40);
  const gsapRef = useGsapHero(introReady && entered);
  const [videoReady, setVideoReady] = useState(false);

  const heroStats = useMemo(
    () => [
      { value: '12+', label: t('hero.statCities') },
      { value: '24', label: t('hero.statProperties') },
      { value: '01', label: t('hero.statCollection') },
    ],
    [t]
  );

  const sideRailClass = isRtl
    ? 'hero-enter-item hero-enter-2 absolute right-6 md:right-12 top-1/2 -translate-y-1/2 z-20 hidden xl:flex flex-col gap-3 type-display-sm text-white/25'
    : 'hero-enter-item hero-enter-2 absolute left-6 md:left-12 top-1/2 -translate-y-1/2 z-20 hidden xl:flex flex-col gap-3 type-display-sm text-white/25 [writing-mode:vertical-rl] rotate-180';

  return (
    <section
      ref={gsapRef}
      className={`hero-cinematic relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-celestial-deep ${entered ? 'hero-enter-ready' : ''} ${videoReady ? 'hero-cinematic--video-ready' : ''}`}
      aria-label={t('hero.ariaLabel')}
    >
      <div
        className="absolute inset-0 z-0 hero-media-wrap"
        style={{
          transform: `translate3d(0, ${parallaxY * 0.45}px, 0) scale(${1 + parallaxY * 0.00012})`,
        }}
      >
        <img
          src={HERO_POSTER}
          alt=""
          aria-hidden
          className="absolute inset-0 w-full h-full object-cover"
          fetchPriority="high"
          decoding="async"
        />
        <video
          className="cinematic-video hero-cinematic__video absolute inset-0 animate-slow-zoom"
          autoPlay
          muted
          loop
          playsInline
          poster={HERO_POSTER}
          onLoadedData={() => setVideoReady(true)}
        >
          <source src={HERO_VIDEO} type="video/mp4" />
        </video>
        <img
          src={HERO_STILL}
          alt=""
          aria-hidden
          className="absolute inset-0 w-full h-full object-cover opacity-0 md:opacity-[0.12] mix-blend-soft-light pointer-events-none"
          loading="lazy"
          decoding="async"
        />
      </div>

      <div
        className="absolute inset-0 z-[5] video-overlay-gradient pointer-events-none"
        data-parallax="0.08"
        aria-hidden
      />
      <div className="hero-vignette absolute inset-0 z-[6] pointer-events-none" aria-hidden />
      <div
        className="hero-light-leak mouse-shift-soft absolute inset-0 z-[6] pointer-events-none"
        data-parallax="0.14"
        aria-hidden
      />
      <div className="hero-floor-fade absolute inset-x-0 bottom-0 h-2/5 z-[7] pointer-events-none" aria-hidden />
      <div className="hero-frame-lines absolute inset-0 z-[8] pointer-events-none hidden lg:block" aria-hidden />

      <Suspense fallback={null}>
        <DepthAmbient />
      </Suspense>

      <div className="film-grain z-[9]" aria-hidden />

      <div className="hero-campaign-meta absolute top-28 md:top-32 left-0 right-0 z-20 container-editorial hidden md:flex justify-between items-start pointer-events-none">
        <span className="hero-enter-item hero-enter-1 type-display-sm text-white/35">
          {t('hero.boutique')}
        </span>
        <span className="hero-enter-item hero-enter-1 type-display-sm text-luxury-gold/70">
          {t('hero.digitalExperience')}
        </span>
      </div>

      <div className="relative z-20 h-full flex flex-col justify-end md:justify-center container-editorial pb-32 md:pb-0 pt-28">
        <div className="max-w-6xl">
          <p className="hero-gsap-fade hero-enter-item hero-enter-1 type-display-sm text-luxury-gold/90 mb-5">
            {t('hero.brand')}
          </p>

          <div className="hero-headline-block">
            <p className="hero-gsap-line overflow-hidden pb-1">
              <span className="hero-enter-item hero-enter-2 type-hero-accent text-luxury-gold block">
                {t('hero.accentLine')}
              </span>
            </p>
            <h1 className="mt-0">
              <span className="hero-gsap-line block overflow-hidden">
                <span className="hero-enter-item hero-enter-3 type-hero-xl type-hero-campaign text-white block">
                  {t('hero.headline')}
                </span>
              </span>
            </h1>
          </div>

          <p className="hero-gsap-fade hero-enter-item hero-enter-4 type-lead text-luxury-cream/85 max-w-xl mt-8 !text-[1rem] md:!text-[1.0625rem] !text-luxury-cream/85">
            {t('hero.lead')}
          </p>

          <div className="hero-gsap-fade hero-enter-item hero-enter-5 mt-11 flex flex-wrap items-center gap-4 md:gap-5">
            <EditorialButton href="#destinations" variant="premium">
              {t('hero.exploreDestinations')}
            </EditorialButton>
            <EditorialButton href="#story" variant="ghost">
              {t('hero.ourStory')}
            </EditorialButton>
          </div>
        </div>
      </div>

      <div className="hero-stats-rail absolute bottom-0 inset-x-0 z-20 border-t border-white/10 bg-celestial-deep/40 backdrop-blur-md">
        <div className="container-editorial py-5 md:py-6 flex flex-wrap items-center justify-between gap-6">
          <ul className="hero-gsap-fade flex flex-wrap gap-10 md:gap-14">
            {heroStats.map((stat) => (
              <li key={stat.label} className="flex flex-col gap-1">
                <span className="font-display text-2xl md:text-3xl font-bold text-white tracking-tight">
                  {stat.value}
                </span>
                <span className="type-display-sm text-white/40">{stat.label}</span>
              </li>
            ))}
          </ul>
          <p className="hero-gsap-fade hidden lg:block type-display-sm text-white/30 max-w-xs text-end">
            {t('hero.railTagline')}
          </p>
        </div>
      </div>

      <div className="hero-enter-item hero-enter-6 mouse-shift float-subtle absolute bottom-28 md:bottom-32 end-6 md:end-12 z-20 hidden md:flex flex-col items-end gap-2">
        <span className="type-display-sm text-white/30">{t('hero.scroll')}</span>
        <div className="hero-scroll-line" />
      </div>

      <div className={sideRailClass}>
        <span>{t('hero.est')}</span>
        <span className="text-luxury-gold/50">—</span>
        <span>{t('hero.independentLuxury')}</span>
      </div>
    </section>
  );
}

export default memo(CinematicHero);
