import React, { useMemo, useState } from 'react';
import PageMeta from '../components/seo/PageMeta';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { useTranslation } from '../context/LocaleContext';
import CinematicHero from '../components/home/CinematicHero';
import CampaignIntro, { hasSeenCampaignIntro } from '../components/motion/CampaignIntro';
import StorySplitSection from '../components/home/StorySplitSection';
import HotelExperienceSection from '../components/home/HotelExperienceSection';
import FeaturedDestinations from '../components/home/FeaturedDestinations';
import LifestyleCultureSection from '../components/home/LifestyleCultureSection';
import EditorialGallery from '../components/home/EditorialGallery';
import BookingCTA from '../components/home/BookingCTA';
import SectionHeader from '../components/ui/SectionHeader';
import { Send } from 'lucide-react';

const PILLAR_IMAGES = [
  'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1520250497591-112f2f40a3b4?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=900&q=80',
];

const REVIEWS = [
  {
    quote:
      'Every detail felt intentional—from the locally curated art to the staff who knew exactly where we should dine. It felt like staying with friends who happen to run a world-class hotel.',
    name: 'Elena Rostova',
    city: 'Geneva',
    initial: 'ER',
  },
  {
    quote:
      'The communal dinner table changed how we travel. We met neighbours, makers, and fellow guests—and left with a deeper connection to the city than any guidebook could offer.',
    name: 'Marcus Chen',
    city: 'Singapore',
    initial: 'MC',
  },
  {
    quote:
      'Singular design in every corner. No two rooms felt the same, yet everything was impeccably comfortable. Aurora delivers boutique soul with luxury polish.',
    name: 'Sofia Andersson',
    city: 'Stockholm',
    initial: 'SA',
  },
  {
    quote:
      'The app made our stay effortless—early check-in, pillow preferences, local tours. Technology that disappears until you need it. Exactly what modern travelers want.',
    name: 'James Whitfield',
    city: 'London',
    initial: 'JW',
  },
  {
    quote:
      'Historic architecture honoured beautifully. Walking through the lobby felt like entering a story—then our suite surprised us with contemporary warmth and smart comforts.',
    name: 'Amara Okonkwo',
    city: 'Lagos',
    initial: 'AO',
  },
];

export default function Home() {
  const { t, messages } = useTranslation();
  const { rooms, user, createBooking } = useAppContext();
  const navigate = useNavigate();

  const marqueeItems = messages.home.marquee;
  const pillars = useMemo(
    () => [
      {
        tag: t('home.pillarConciergeTag'),
        title: t('home.pillarConciergeTitle'),
        desc: t('home.pillarConciergeDesc'),
        image: PILLAR_IMAGES[0],
        offset: false,
      },
      {
        tag: t('home.pillarCommunityTag'),
        title: t('home.pillarCommunityTitle'),
        desc: t('home.pillarCommunityDesc'),
        image: PILLAR_IMAGES[1],
        offset: true,
      },
      {
        tag: t('home.pillarTechTag'),
        title: t('home.pillarTechTitle'),
        desc: t('home.pillarTechDesc'),
        image: PILLAR_IMAGES[2],
        offset: false,
      },
    ],
    [t]
  );
  const [introReady, setIntroReady] = useState(hasSeenCampaignIntro);
  const [roomId, setRoomId] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState('2');
  const [specialRequests, setSpecialRequests] = useState('');
  const [bookingStatus, setBookingStatus] = useState({ success: null, message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [contactSent, setContactSent] = useState(false);

  const bookingRooms = rooms.slice(0, 6);

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      setBookingStatus({
        success: false,
        message: t('home.bookingSignIn'),
      });
      setTimeout(() => navigate('/dashboard'), 3000);
      return;
    }
    if (!roomId || !checkIn || !checkOut) {
      setBookingStatus({ success: false, message: t('home.bookingRequired') });
      return;
    }
    setIsSubmitting(true);
    setBookingStatus({ success: null, message: '' });
    try {
      await createBooking(parseInt(roomId), checkIn, checkOut, parseInt(guests), specialRequests);
      setBookingStatus({
        success: true,
        message: t('home.bookingSuccess'),
      });
      setRoomId('');
      setCheckIn('');
      setCheckOut('');
      setSpecialRequests('');
    } catch (error) {
      setBookingStatus({
        success: false,
        message: error.message || t('home.bookingUnavailable'),
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    setContactSent(true);
    setContactForm({ name: '', email: '', message: '' });
    setTimeout(() => setContactSent(false), 4000);
  };

  return (
    <div className="bg-luxury-cream min-h-screen text-celestial-deep overflow-hidden">
      <PageMeta path="/" />
      <CampaignIntro
        skip={introReady}
        onComplete={() => setIntroReady(true)}
      />
      <CinematicHero introReady={introReady} />

      {/* ——— MARQUEE ——— */}
      <div className="section-enter marquee-band bg-celestial-night text-luxury-cream py-4 overflow-hidden">
        <div className="flex whitespace-nowrap animate-marquee-slow">
          {[0, 1].map((block) => (
            <div
              key={block}
              className={`flex items-center gap-10 text-[10px] sm:text-xs tracking-[0.42em] uppercase font-medium ${block === 1 ? 'pl-10' : ''}`}
            >
              {marqueeItems.map((item) => (
                <React.Fragment key={`${block}-${item}`}>
                  <span>{item}</span>
                  <span className="text-luxury-gold/60 font-sans text-base">•</span>
                </React.Fragment>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ——— EDITORIAL MANIFESTO STRIP ——— */}
      <section className="section-enter section-pad bg-luxury-cream border-b border-luxury-sand">
        <div className="container-editorial grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <p className="lg:col-span-4 type-display-sm text-luxury-slate reveal">
            {t('home.campaignEyebrow')}
          </p>
          <div className="lg:col-span-8 reveal reveal-delay-1">
            <p className="type-lead text-balance max-w-3xl">{t('home.campaignLead')}</p>
            <div className="rule-gold mt-8 reveal-line" />
          </div>
        </div>
      </section>

      {/* ——— SIGNATURE PILLARS ——— */}
      <section className="section-enter section-pad">
        <div className="container-editorial">
          <SectionHeader
            index="01"
            eyebrow={t('home.pillarsEyebrow')}
            title={t('home.pillarsTitle')}
            titleAccent={t('home.pillarsTitleAccent')}
            description={t('home.pillarsDesc')}
            className="mb-16 md:mb-20"
          />

          <div className="reveal-stagger grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-14">
            {pillars.map((pillar, idx) => (
              <article
                key={pillar.title}
                className={`portrait-card reveal-child flex flex-col ${pillar.offset ? 'md:pt-16' : ''}`}
              >
                <div className="card-media aspect-[3/4] relative">
                  <img src={pillar.image} alt={pillar.title} className="w-full h-full object-cover" />
                  <span className="absolute top-5 left-5 glass-panel text-white section-eyebrow px-4 py-2">
                    {pillar.tag}
                  </span>
                  <span className="absolute bottom-5 right-5 card-index bg-celestial-deep/80 px-3 py-1">
                    0{idx + 1}
                  </span>
                </div>
                <div className="pt-7 space-y-3">
                  <h3 className="text-base font-display uppercase tracking-[0.12em] font-bold">
                    {pillar.title}
                  </h3>
                  <p className="type-quote text-luxury-slate text-sm">{pillar.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <FeaturedDestinations rooms={rooms} />

      <StorySplitSection />

      <LifestyleCultureSection />

      <HotelExperienceSection />

      <EditorialGallery />

      {/* ——— REVIEWS ——— */}
      <section className="section-enter section-pad bg-luxury-sand/70 overflow-hidden">
        <div className="container-editorial mb-12">
          <SectionHeader
            eyebrow={t('home.reviewsEyebrow')}
            title={t('home.reviewsTitle')}
            titleAccent={t('home.reviewsTitleAccent')}
            align="left"
            className="!items-start !text-left"
          />
        </div>
        <div className="overflow-hidden reveal-scale">
          <div className="reviews-track">
            {[...REVIEWS, ...REVIEWS].map((review, i) => (
              <blockquote key={`${review.name}-${i}`} className="review-card bg-white p-8 border border-luxury-sand">
                <p className="type-quote text-luxury-slate">&ldquo;{review.quote}&rdquo;</p>
                <footer className="flex items-center gap-3 mt-8 pt-6 border-t border-luxury-sand">
                  <div className="w-10 h-10 rounded-full bg-luxury-gold/12 text-luxury-gold-dark flex items-center justify-center text-xs font-bold font-display">
                    {review.initial}
                  </div>
                  <div>
                    <cite className="not-italic type-display-sm text-celestial-deep font-semibold">
                      {review.name}
                    </cite>
                    <p className="section-eyebrow text-luxury-slate mt-0.5">{review.city}</p>
                  </div>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* ——— PARTNER ——— */}
      <section id="partner" className="section-enter section-pad bg-luxury-cream border-t border-luxury-sand">
        <div className="container-editorial grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          <div className="reveal">
            <SectionHeader
              index="07"
              eyebrow={t('home.partnerEyebrow')}
              title={t('home.partnerTitle')}
              titleAccent={t('home.partnerTitleAccent')}
              description={t('home.partnerDesc')}
              align="left"
              className="!items-start !text-left"
            />
          </div>
          <form onSubmit={handleContactSubmit} className="reveal-scale space-y-4 bg-white border border-luxury-sand p-8 md:p-10 shadow-sm">
            {contactSent && (
              <p className="section-eyebrow text-aurora-rose">{t('home.contactSent')}</p>
            )}
            <input
              type="text"
              required
              placeholder={t('home.contactName')}
              value={contactForm.name}
              onChange={(e) => setContactForm((f) => ({ ...f, name: e.target.value }))}
              className="input-editorial !bg-luxury-cream !text-celestial-deep !border-luxury-sand focus:!border-luxury-gold"
            />
            <input
              type="email"
              required
              placeholder={t('home.contactEmail')}
              value={contactForm.email}
              onChange={(e) => setContactForm((f) => ({ ...f, email: e.target.value }))}
              className="input-editorial !bg-luxury-cream !text-celestial-deep !border-luxury-sand"
            />
            <textarea
              rows={4}
              required
              placeholder={t('home.contactMessage')}
              value={contactForm.message}
              onChange={(e) => setContactForm((f) => ({ ...f, message: e.target.value }))}
              className="input-editorial !bg-luxury-cream !text-celestial-deep !border-luxury-sand resize-none"
            />
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 bg-celestial-deep text-luxury-cream type-display-sm font-bold py-4 hover:bg-celestial-night transition-colors"
            >
              {t('home.contactSubmit')} <Send size={14} />
            </button>
          </form>
        </div>
      </section>

      <BookingCTA
        bookingRooms={bookingRooms}
        roomId={roomId}
        setRoomId={setRoomId}
        checkIn={checkIn}
        setCheckIn={setCheckIn}
        checkOut={checkOut}
        setCheckOut={setCheckOut}
        guests={guests}
        setGuests={setGuests}
        specialRequests={specialRequests}
        setSpecialRequests={setSpecialRequests}
        bookingStatus={bookingStatus}
        isSubmitting={isSubmitting}
        onSubmit={handleBookingSubmit}
      />
    </div>
  );
}
