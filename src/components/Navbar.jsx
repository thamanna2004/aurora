import React, { memo, useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import AuroraLogo from './brand/AuroraLogo';
import MenuToggle from './nav/MenuToggle';
import FullscreenMenu from './nav/FullscreenMenu';
import LanguageSwitcher from './layout/LanguageSwitcher';
import { buildTopNavLinks } from '../config/navigation.i18n';
import { useTranslation } from '../context/LocaleContext';
import { useNavbarScroll } from '../hooks/useNavbarScroll';

function Navbar() {
  const location = useLocation();
  const { t } = useTranslation();
  const [menuOpen, setMenuOpen] = useState(false);
  const isHome = location.pathname === '/';
  const { scrolled, overHero } = useNavbarScroll(isHome);
  const topNavLinks = useMemo(() => buildTopNavLinks(t), [t]);

  const immersive = isHome && overHero && !scrolled && !menuOpen;

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const isTopLinkActive = useCallback(
    (href) => {
      if (!href?.startsWith('/#')) return false;
      return location.pathname === '/' && location.hash === href.replace('/', '');
    },
    [location.pathname, location.hash]
  );

  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const toggleMenu = useCallback(() => setMenuOpen((o) => !o), []);

  return (
    <>
      <header
        className={[
          'nav-shell',
          immersive && 'nav-shell--immersive',
          (!immersive || scrolled) && 'nav-shell--scrolled',
          menuOpen && 'nav-shell--menu-open',
        ]
          .filter(Boolean)
          .join(' ')}
      >
        <div className="nav-shell__inner container-editorial">
          <Link
            to="/"
            className="nav-shell__logo group"
            aria-label={t('a11y.home')}
          >
            <AuroraLogo size={immersive ? 'navCompact' : 'nav'} priority={isHome} />
          </Link>

          <nav className="nav-shell__primary" aria-label={t('a11y.primaryNav')}>
            <ul className="nav-shell__primary-list">
              {topNavLinks.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className={`nav-shell__primary-link ${isTopLinkActive(item.href) ? 'is-active' : ''}`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="nav-shell__actions">
            <LanguageSwitcher variant="navbar" className="nav-shell__lang" />
            <MenuToggle
              open={menuOpen}
              onClick={toggleMenu}
              className="nav-shell__menu-btn"
            />
            <a href="/#booking-section" className="nav-shell__reserve">
              {t('nav.reserve')}
            </a>
          </div>
        </div>
      </header>

      <FullscreenMenu open={menuOpen} onClose={closeMenu} />
    </>
  );
}

export default memo(Navbar);
