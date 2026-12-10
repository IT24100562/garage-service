import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useEffect, useRef, useState } from 'react';
import LanguageSwitcher from './LanguageSwitcher';

const WhatsAppIcon = () => (
  <svg viewBox="0 0 32 32" aria-hidden="true" className="whatsapp-icon">
    <path
      fill="currentColor"
      d="M16.01 3.2C8.94 3.2 3.2 8.92 3.2 15.98c0 2.46.7 4.86 2.03 6.93L3 29l6.29-2.2a12.78 12.78 0 0 0 6.72 1.9h.01c7.06 0 12.79-5.73 12.79-12.79S23.08 3.2 16.01 3.2Zm0 23.42h-.01c-2.08 0-4.11-.56-5.9-1.62l-.42-.25-3.73 1.3 1.24-3.82-.28-.39a10.66 10.66 0 0 1-1.74-5.86c0-5.88 4.78-10.67 10.67-10.67 2.84 0 5.52 1.11 7.53 3.12a10.58 10.58 0 0 1 3.13 7.54c0 5.88-4.79 10.67-10.49 10.67Zm5.85-7.98c-.32-.16-1.9-.94-2.2-1.05-.3-.11-.52-.16-.74.16-.22.32-.85 1.05-1.04 1.26-.19.22-.38.24-.7.08-.32-.16-1.34-.49-2.56-1.57-.95-.84-1.6-1.88-1.79-2.2-.19-.32-.02-.49.14-.65.14-.14.32-.38.48-.57.16-.19.22-.32.32-.54.11-.22.05-.4-.03-.57-.08-.16-.74-1.79-1.02-2.46-.26-.63-.52-.54-.74-.55h-.63c-.22 0-.57.08-.87.4-.3.32-1.14 1.11-1.14 2.71 0 1.6 1.17 3.15 1.33 3.37.16.22 2.3 3.52 5.57 4.94.78.34 1.39.54 1.86.69.78.25 1.48.21 2.04.13.62-.09 1.9-.78 2.17-1.53.27-.75.27-1.39.19-1.53-.08-.14-.3-.22-.62-.38Z"
    />
  </svg>
);

const Navbar = () => {
  const { t } = useTranslation();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isNavVisible, setIsNavVisible] = useState(true);
  const lastScrollYRef = useRef(0);

  const navLinks = [
    { path: '/', label: t('nav.home') },
    { path: '/services', label: t('nav.services') },
    { path: '/about', label: t('nav.about') },
    { path: '/gallery', label: t('nav.gallery') },
    { path: '/contact', label: t('nav.contact') }
  ];

  const isActive = (path) => location.pathname === path;

  useEffect(() => {
    const onScroll = () => {
      const currentScrollY = window.scrollY;

      setIsScrolled(currentScrollY > 24);

      if (isMenuOpen && currentScrollY > 0) {
        setIsMenuOpen(false);
      }

      if (currentScrollY <= 8) {
        setIsNavVisible(true);
      } else {
        const scrollingDown = currentScrollY > lastScrollYRef.current + 4;
        const scrollingUp = currentScrollY < lastScrollYRef.current - 4;

        if (scrollingDown) setIsNavVisible(false);
        if (scrollingUp) setIsNavVisible(true);
      }

      lastScrollYRef.current = currentScrollY;
    };

    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, [isMenuOpen]);

  useEffect(() => {
    setIsMenuOpen(false);
    setIsNavVisible(true);
  }, [location.pathname]);

  return (
    <>
      <nav className={`top-nav ${isScrolled ? 'top-nav--compact' : ''} ${isNavVisible ? '' : 'top-nav--hidden'}`}>
      <div className="top-nav__inner">
        {/* Logo */}
        <Link to="/" className="top-nav__brand">
          <img
            src="/logo/jegan-prime-logo.png"
            alt="Jegan Prime Auto Care"
            className="top-nav__brand-logo"
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="top-nav__links hidden-mobile">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`top-nav__link ${isActive(link.path) ? 'is-active' : ''}`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Actions */}
        <div className="top-nav__actions">
          <LanguageSwitcher />

          {/* Mobile Menu Button */}
          <button
            className="show-mobile mobile-menu-btn"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            {isMenuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`top-nav__drawer-backdrop show-mobile ${isMenuOpen ? 'is-open' : ''}`}
        onClick={() => setIsMenuOpen(false)}
      />

      <aside className={`top-nav__drawer show-mobile ${isMenuOpen ? 'is-open' : ''}`}>
          <div className="top-nav__drawer-links">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsMenuOpen(false)}
                className={`top-nav__drawer-link ${isActive(link.path) ? 'is-active' : ''}`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="top-nav__drawer-actions">
            <LanguageSwitcher />
          </div>
      </aside>

      <a
        href="https://wa.me/94715264434"
        className="whatsapp-float"
        title="Chat on WhatsApp"
        aria-label="Chat on WhatsApp"
        target="_blank"
        rel="noreferrer"
      >
        <WhatsAppIcon />
      </a>

    </>
  );
};

export default Navbar;
