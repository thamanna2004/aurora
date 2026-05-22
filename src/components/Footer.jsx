import React, { memo, useCallback, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowUp } from 'lucide-react';
import { scrollToTop as smoothScrollToTop } from '../lib/lenis';
import { IconFacebook, IconInstagram, IconLinkedIn } from './icons/SocialIcons';
import AuroraLogo from './brand/AuroraLogo';
import { useTranslation } from '../context/LocaleContext';

const SOCIAL = [
  { Icon: IconInstagram, label: 'Instagram', href: '#' },
  { Icon: IconFacebook, label: 'Facebook', href: '#' },
  { Icon: IconLinkedIn, label: 'LinkedIn', href: '#' },
];

function Footer() {
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const links = useMemo(
    () => ({
      explore: [
        { label: t('footer.destinations'), href: '/#destinations' },
        { label: t('footer.properties'), to: '/suites' },
        { label: t('footer.experiences'), href: '/#experiences' },
        { label: t('footer.gallery'), href: '/#gallery' },
      ],
      brand: [
        { label: t('footer.ourStory'), href: '/#story' },
        { label: t('footer.lifestyle'), href: '/#lifestyle' },
        { label: t('footer.partner'), href: '/#partner' },
        { label: t('footer.reserve'), href: '/#booking-section' },
      ],
    }),
    [t]
  );

  const scrollToTop = useCallback(() => smoothScrollToTop(false), []);

  const handleNewsletter = useCallback(
    (e) => {
      e.preventDefault();
      if (!email.trim()) return;
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    },
    [email]
  );

  return (
    <footer className="section-enter site-footer">
      <div className="site-footer__inner container-editorial">
        <div className="site-footer__hero">
          <div className="site-footer__brand">
            <Link to="/" className="site-footer__logo group" aria-label={t('a11y.home')}>
              <AuroraLogo size="footer" />
            </Link>
            <p className="site-footer__tagline type-body text-luxury-slate max-w-sm mt-8 !text-[0.9375rem]">
              {t('footer.tagline')}
            </p>
            <div className="site-footer__social" aria-label="Social media">
              {SOCIAL.map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  className="site-footer__social-link"
                  aria-label={label}
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          <div className="site-footer__newsletter">
            <span className="section-eyebrow text-luxury-gold">{t('footer.newsletterEyebrow')}</span>
            <h3 className="site-footer__newsletter-title">{t('footer.newsletterTitle')}</h3>
            <p className="type-body text-luxury-slate text-sm mt-3 max-w-md leading-relaxed">
              {t('footer.newsletterDesc')}
            </p>
            <form className="site-footer__newsletter-form" onSubmit={handleNewsletter}>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t('footer.emailPlaceholder')}
                className="site-footer__newsletter-input"
                aria-label={t('footer.emailPlaceholder')}
              />
              <button type="submit" className="site-footer__newsletter-btn">
                {t('footer.subscribe')}
              </button>
            </form>
            {subscribed && (
              <p className="section-eyebrow text-luxury-gold mt-4" role="status">
                {t('footer.subscribed')}
              </p>
            )}
          </div>
        </div>

        <div className="site-footer__links">
          <div>
            <h4 className="site-footer__col-title">{t('footer.explore')}</h4>
            <ul className="site-footer__col-list">
              {links.explore.map((item) => (
                <li key={item.label}>
                  {item.to ? (
                    <Link to={item.to} className="site-footer__link">
                      {item.label}
                    </Link>
                  ) : (
                    <a href={item.href} className="site-footer__link">
                      {item.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="site-footer__col-title">{t('footer.brand')}</h4>
            <ul className="site-footer__col-list">
              {links.brand.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="site-footer__link">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="site-footer__col-title">{t('nav.contact')}</h4>
            <ul className="site-footer__col-list">
              <li>
                <a
                  href="mailto:concierge@aurora-hotels.com"
                  className="site-footer__link inline-flex items-center gap-2"
                >
                  <Mail size={12} className="text-luxury-gold shrink-0" />
                  concierge@aurora-hotels.com
                </a>
              </li>
              <li>
                <span className="site-footer__link text-luxury-slate/70">
                  {t('nav.globalReservations')}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="site-footer__bar">
          <p className="site-footer__copy">
            {t('footer.copyright', { year: new Date().getFullYear() })}
          </p>
          <nav className="site-footer__legal" aria-label={t('footer.legal')}>
            <a href="#" className="site-footer__legal-link">
              {t('footer.privacy')}
            </a>
            <a href="#" className="site-footer__legal-link">
              {t('footer.terms')}
            </a>
          </nav>
          <button
            type="button"
            onClick={scrollToTop}
            className="site-footer__top"
            aria-label={t('footer.backToTop')}
          >
            <ArrowUp size={15} />
          </button>
        </div>
      </div>
    </footer>
  );
}

export default memo(Footer);
