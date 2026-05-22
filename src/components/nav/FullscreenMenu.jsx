import React, { memo, useEffect, useMemo, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';
import { useAppContext } from '../../context/AppContext';
import { useTranslation } from '../../context/LocaleContext';
import AuroraLogo from '../brand/AuroraLogo';
import LanguageSwitcher from '../layout/LanguageSwitcher';
import {
  buildMenuPrimary,
  buildMenuSecondary,
  MENU_SOCIAL,
  MENU_CONTACT,
  MENU_VISUAL,
} from '../../config/navigation.i18n';

const ease = [0.16, 1, 0.3, 1];

const MenuLink = memo(function MenuLink({ item, className, onNavigate, children }) {
  const Tag = item.to ? Link : 'a';
  const props = item.to
    ? { to: item.to, onClick: onNavigate }
    : { href: item.href, onClick: onNavigate };
  return (
    <Tag {...props} className={className}>
      {children ?? item.label}
    </Tag>
  );
});

const PrimaryGroup = memo(function PrimaryGroup({ group, index, onNavigate, isActive }) {
  return (
    <motion.li
      className="menu-primary__group"
      data-menu-primary
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease, delay: 0.12 + index * 0.08 }}
    >
      <MenuLink
        item={group}
        className={`menu-primary__title ${isActive(group) ? 'is-active' : ''}`}
        onNavigate={onNavigate}
      />
      <ul className="menu-primary__subs">
        {group.sub.map((sub, i) => (
          <motion.li
            key={sub.label}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 + index * 0.08 + i * 0.05, duration: 0.5, ease }}
          >
            <MenuLink item={sub} className="menu-primary__sub" onNavigate={onNavigate} />
          </motion.li>
        ))}
      </ul>
    </motion.li>
  );
});

function FullscreenMenu({ open, onClose }) {
  const { user } = useAppContext();
  const { t } = useTranslation();
  const overlayRef = useRef(null);
  const visualRef = useRef(null);
  const panelRef = useRef(null);
  const location = useLocation();

  const menuPrimary = useMemo(() => buildMenuPrimary(t), [t]);
  const menuSecondary = useMemo(() => buildMenuSecondary(t), [t]);

  const isActive = (item) => {
    if (item.to) return location.pathname === item.to;
    if (item.href?.startsWith('/#')) {
      return location.pathname === '/' && location.hash === item.href.replace('/', '');
    }
    return false;
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!open || !overlayRef.current) return;

    const ctx = gsap.context(() => {
      if (visualRef.current) {
        gsap.fromTo(
          visualRef.current.querySelector('.menu-overlay__video'),
          { scale: 1.12 },
          { scale: 1, duration: 1.4, ease: 'power3.out' }
        );
      }
      gsap.from('[data-menu-secondary]', {
        opacity: 0,
        y: 14,
        duration: 0.65,
        stagger: 0.05,
        ease: 'power3.out',
        delay: 0.45,
      });
      gsap.from('[data-menu-utility]', {
        opacity: 0,
        y: 10,
        duration: 0.55,
        stagger: 0.06,
        ease: 'power3.out',
        delay: 0.55,
      });
    }, overlayRef);

    return () => ctx.revert();
  }, [open]);

  const handleNavigate = () => onClose();

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={overlayRef}
          className="menu-overlay"
          role="dialog"
          aria-modal="true"
          aria-label={t('a11y.siteNav')}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease }}
        >
          <motion.aside
            ref={visualRef}
            className="menu-overlay__visual"
            initial={{ opacity: 0, x: -32 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.75, ease }}
          >
            <video
              className="menu-overlay__video"
              autoPlay
              muted
              loop
              playsInline
              poster={MENU_VISUAL.image}
            >
              <source src={MENU_VISUAL.video} type="video/mp4" />
            </video>
            <img src={MENU_VISUAL.image} alt="" className="menu-overlay__image" aria-hidden loading="lazy" />
            <div className="menu-overlay__visual-shade" aria-hidden />
            <div className="film-grain menu-overlay__grain" aria-hidden />
            <p className="menu-overlay__visual-tag type-display-sm">{t('nav.menuTagline')}</p>
          </motion.aside>

          <motion.div
            ref={panelRef}
            className="menu-overlay__panel"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 24 }}
            transition={{ duration: 0.7, ease, delay: 0.05 }}
          >
            <header className="menu-overlay__panel-head">
              <Link
                to="/"
                onClick={handleNavigate}
                className="menu-overlay__panel-logo"
                aria-label={t('a11y.home')}
              >
                <AuroraLogo size="navCompact" />
              </Link>
              <button type="button" onClick={onClose} className="menu-overlay__close">
                {t('nav.close')}
              </button>
            </header>

            <div className="menu-overlay__scroll">
              <nav className="menu-primary" aria-label={t('a11y.primaryNav')}>
                <ul className="menu-primary__list">
                  {menuPrimary.map((group, i) => (
                    <PrimaryGroup
                      key={group.id}
                      group={group}
                      index={i}
                      onNavigate={handleNavigate}
                      isActive={isActive}
                    />
                  ))}
                </ul>
              </nav>
            </div>

            <footer className="menu-overlay__footer">
              <nav className="menu-secondary" aria-label="Secondary">
                <ul className="menu-secondary__list">
                  {menuSecondary.map((item) => (
                    <li key={item.label} data-menu-secondary>
                      <MenuLink
                        item={item}
                        className={`menu-secondary__link ${item.accent ? 'menu-secondary__link--accent' : ''}`}
                        onNavigate={handleNavigate}
                      />
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="menu-overlay__utility">
                <div className="menu-overlay__utility-col" data-menu-utility>
                  <span className="menu-overlay__utility-label type-display-sm">{t('nav.follow')}</span>
                  <ul className="menu-overlay__social">
                    {MENU_SOCIAL.map((s) => (
                      <li key={s.label}>
                        <a href={s.href} className="menu-overlay__social-link">
                          {s.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="menu-overlay__utility-col menu-overlay__utility-col--lang" data-menu-utility>
                  <span className="menu-overlay__utility-label type-display-sm">{t('a11y.language')}</span>
                  <LanguageSwitcher variant="menu" />
                </div>

                <div className="menu-overlay__utility-col menu-overlay__utility-col--contact" data-menu-utility>
                  <a href={`mailto:${MENU_CONTACT.email}`} className="menu-overlay__email">
                    {MENU_CONTACT.email}
                  </a>
                  <span className="menu-overlay__reservations type-display-sm">
                    {t('nav.globalReservations')}
                  </span>
                  <Link
                    to="/dashboard"
                    onClick={handleNavigate}
                    className="menu-overlay__signin"
                  >
                    {user ? t('nav.account') : t('nav.signIn')}
                  </Link>
                </div>
              </div>
            </footer>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default memo(FullscreenMenu);
