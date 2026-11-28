/**
 * ============================================================================
 * NAVBAR.JSX — Site header
 * ============================================================================
 * - Sticky header on warm paper; gains a hairline border once scrolled.
 * - Desktop (≥1024px): inline links + "Start a project" CTA.
 * - Mobile: menu button opens a full-height sheet with large tap targets
 *   and direct email/phone actions. Escape closes it; body scroll locks.
 * - Hash links (/#products) are handled by ScrollToTop in App.jsx.
 * ============================================================================
 */

import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight, Mail, Phone } from 'lucide-react';
import Logo from '../brand/Logo';
import { primaryNav, companyInfo } from '../../data/siteData';

const Navbar = () => {
  const location = useLocation();
  // The menu is "open for" one location; any navigation closes it without
  // needing an effect that resets state.
  const [openFor, setOpenFor] = useState(null);
  const isOpen = openFor === location.key;
  const setIsOpen = (next) => {
    const value = typeof next === 'function' ? next(isOpen) : next;
    setOpenFor(value ? location.key : null);
  };
  const [isScrolled, setIsScrolled] = useState(false);
  const menuButtonRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      setOpenFor(null);
      // Focus was inside the menu that is now hidden: return it to the button.
      menuButtonRef.current?.focus();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen]);

  const isActive = (path) => {
    if (path.startsWith('/#')) return location.pathname === '/' && location.hash === path.slice(1);
    return location.pathname === path;
  };

  return (
    <>
    <header
      className={`sticky top-0 z-50 transition-colors duration-200 ${
        isScrolled || isOpen
          ? 'border-b border-line bg-paper/95 backdrop-blur supports-[backdrop-filter]:bg-paper/85'
          : 'border-b border-transparent bg-paper'
      }`}
    >
      <nav aria-label="Primary" className="container-site flex h-16 items-center justify-between lg:h-[4.5rem]">
        <Link to="/" className="-m-1 rounded-md p-1" aria-label="Anjaya Systems — home">
          <Logo />
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {primaryNav.map((link) => (
            <li key={link.path}>
              <NavLink
                to={link.path}
                className={`rounded-lg px-3.5 py-2 text-[0.9375rem] font-medium transition-colors ${
                  isActive(link.path)
                    ? 'text-ink-950'
                    : 'text-ink-600 hover:bg-paper-2 hover:text-ink-950'
                }`}
                aria-current={isActive(link.path) ? 'page' : undefined}
              >
                {link.name}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Link to="/contact" className="btn btn-primary btn-sm hidden sm:inline-flex">
            Start a project
          </Link>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-ink-900 hover:bg-paper-2 lg:hidden"
            aria-expanded={isOpen}
            ref={menuButtonRef}
            aria-controls="mobile-menu"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setIsOpen((v) => !v)}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>
    </header>

      {/* Mobile sheet — a sibling of <header>, because the header's
          backdrop-filter would otherwise trap this fixed element inside it. */}
      <div
        id="mobile-menu"
        hidden={!isOpen}
        className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto border-t border-line bg-paper lg:hidden"
      >
        <div className="container-site flex min-h-full flex-col py-6">
          <ul className="divide-y divide-line border-y border-line">
            {primaryNav.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className="flex items-center justify-between py-4 font-display text-xl font-semibold text-ink-950"
                  aria-current={isActive(link.path) ? 'page' : undefined}
                >
                  {link.name}
                  <ArrowRight className="h-5 w-5 text-ink-400" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-8 space-y-3">
            <Link to="/contact" className="btn btn-primary btn-lg w-full">
              Start a project
            </Link>
            <div className="grid grid-cols-2 gap-3">
              <a href={`mailto:${companyInfo.email}`} className="btn btn-secondary">
                <Mail aria-hidden="true" /> Email
              </a>
              <a href={`tel:${companyInfo.phoneIntl}`} className="btn btn-secondary">
                <Phone aria-hidden="true" /> Call
              </a>
            </div>
          </div>

          <p className="mt-auto pt-10 text-sm text-ink-500">
            {companyInfo.email} · {companyInfo.location}
          </p>
        </div>
      </div>
    </>
  );
};

export default Navbar;
