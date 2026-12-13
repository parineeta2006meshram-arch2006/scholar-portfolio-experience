import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUp, ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { PROFESSOR_PROFILE } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';
import { EASE_EDITORIAL, ScrollProgressRule } from './MotionPrimitives';

const LEFT_NAV = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/research', label: 'Research' },
  { to: '/teaching', label: 'Teaching' },
];

const RIGHT_NAV = [
  { to: '/publications', label: 'Publications' },
  { to: '/media', label: 'Media & News' },
  { to: '/contact', label: 'Contact' },
];

const ALL_NAV = [...LEFT_NAV, ...RIGHT_NAV];

function DesktopNavItem({ to, label }: { to: string; label: string }) {
  return (
    <NavLink
      to={to}
      end={to === '/'}
      className={({ isActive }) =>
        `relative py-2 text-[13px] tracking-[0.06em] font-medium transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C83E4D] rounded-sm ${
          isActive
            ? 'text-white'
            : 'text-[#CFC9C2] hover:text-white'
        }`
      }
    >
      {({ isActive }) => (
        <>
          <span>{label}</span>
          {isActive && (
            <motion.span
              layoutId="desktop-nav-indicator"
              transition={{ type: 'spring', stiffness: 360, damping: 30 }}
              className="absolute left-0 right-0 -bottom-[1px] h-[2px] bg-[#C83E4D]"
            />
          )}
        </>
      )}
    </NavLink>
  );
}

export function Layout({ children }: { children: React.ReactNode }) {
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 320);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#1C1917] dark:bg-[#111012] dark:text-[#F3EFEA] transition-colors duration-300">
      <ScrollProgressRule />

      {/* Slim Crimson Announcement Strip (non-sticky so mobile sticky cap remains <15%) */}
      <div className="bg-[#8B1E32] dark:bg-[#9E2236] text-white border-b border-black/15">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 py-1.5 flex items-center justify-center text-center">
          <Link
            to={PROFESSOR_PROFILE.announcement.href}
            className="text-[11px] sm:text-xs font-medium tracking-[0.03em] text-white/95 hover:text-white transition-colors inline-flex items-center gap-1.5 truncate focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded"
          >
            <span className="truncate">{PROFESSOR_PROFILE.announcement.label}</span>
            <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Primary Dark Editorial Navigation Bar */}
      <header className="sticky top-0 z-40 bg-[#181619]/95 backdrop-blur-md text-[#F5F2EB] border-b border-white/10">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 h-16 lg:h-[72px] flex items-center justify-between gap-4">
          {/* Desktop Left Links */}
          <nav
            aria-label="Primary left navigation"
            className="hidden lg:flex items-center gap-7 flex-1 justify-start"
          >
            {LEFT_NAV.map((item) => (
              <DesktopNavItem key={item.to} to={item.to} label={item.label} />
            ))}
          </nav>

          {/* Center Brand Wordmark */}
          <div className="flex items-center lg:justify-center shrink-0">
            <Link
              to="/"
              className="group inline-flex flex-col lg:items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C83E4D] rounded-sm px-1"
            >
              <span className="font-serif text-base sm:text-lg lg:text-xl font-semibold tracking-[0.14em] text-white whitespace-nowrap shrink-0">
                {PROFESSOR_PROFILE.shortMark}
              </span>
            </Link>
          </div>

          {/* Desktop Right Links + Theme Switcher */}
          <div className="hidden lg:flex items-center gap-6 flex-1 justify-end">
            <nav aria-label="Primary right navigation" className="flex items-center gap-7">
              {RIGHT_NAV.map((item) => (
                <DesktopNavItem key={item.to} to={item.to} label={item.label} />
              ))}
            </nav>

            <div className="h-4 w-px bg-white/15 shrink-0" aria-hidden="true" />

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-[#E5E0D8] hover:text-white border border-white/15 hover:border-[#C83E4D] rounded-sm transition-colors duration-200 whitespace-nowrap shrink-0 min-h-[36px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C83E4D]"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-[#E88D97]" aria-hidden="true" />
                  <span>Light</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-[#E88D97]" aria-hidden="true" />
                  <span>Dark</span>
                </>
              )}
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              className="inline-flex items-center justify-center w-11 h-11 text-[#E5E0D8] hover:text-white border border-white/15 rounded-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C83E4D]"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex items-center justify-center w-11 h-11 text-[#E5E0D8] hover:text-white border border-white/15 rounded-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C83E4D]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
              className="lg:hidden bg-[#181619] border-t border-white/10 px-4 py-4"
            >
              <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-white/10">
                {ALL_NAV.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `py-3 min-h-[44px] flex items-center justify-between text-sm tracking-wide transition-colors ${
                        isActive ? 'text-[#E88D97] font-semibold' : 'text-[#E5E0D8] hover:text-white'
                      }`
                    }
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-4 h-4 opacity-50" aria-hidden="true" />
                  </NavLink>
                ))}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Page Content with Smooth Page Transition */}
      <main className="flex-1 flex flex-col">
        <AnimatePresence mode="wait">
          <motion.div
            key={pathname}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.32, ease: EASE_EDITORIAL }}
            className="flex-1 flex flex-col"
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Editorial Footer */}
      <footer className="bg-[#141215] text-[#D6D0C6] border-t border-white/10">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 py-14 lg:py-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-white/10">
            {/* Column 1: Professor Wordmark & Colophon */}
            <div className="md:col-span-5 space-y-4">
              <p className="font-serif text-2xl text-white tracking-wide">
                {PROFESSOR_PROFILE.name}
              </p>
              <p className="text-sm text-[#B3ACA3] leading-relaxed max-w-md">
                {PROFESSOR_PROFILE.designation} · {PROFESSOR_PROFILE.department}.
              </p>
              <p className="text-xs font-mono text-[#8E8880]">
                {PROFESSOR_PROFILE.institutionNote}
              </p>
            </div>

            {/* Column 2: Multi-Page Directory */}
            <div className="md:col-span-3 space-y-3">
              <p className="text-xs font-mono tracking-wider text-[#E88D97]">
                Sections
              </p>
              <ul className="grid grid-cols-2 md:grid-cols-1 gap-y-2 gap-x-4 text-sm">
                {ALL_NAV.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="text-[#D6D0C6] hover:text-white transition-colors inline-flex items-center gap-1 py-0.5"
                    >
                      <span>{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Institutional Link & Developers */}
            <div className="md:col-span-4 space-y-6">
              <div className="space-y-2.5">
                <p className="text-xs font-mono tracking-wider text-[#E88D97]">
                  Institutional Innovation Partner
                </p>
                <a
                  href="https://www.dypcoei.edu.in/incubation-centre/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#8B1E32] hover:bg-[#A82840] rounded-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C83E4D]"
                >
                  <span>DYPCOEI Incubation Centre</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </div>

              <div className="space-y-2 pt-2 border-t border-white/10">
                <a
                  href="https://www.dypcoei.edu.in/incubation-centre/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-white hover:text-[#E88D97] font-medium transition-colors underline underline-offset-4"
                >
                  <span>Designed by Incubation Center, DYPCOEI</span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#8E8880]">
            <p>
              Demonstration Academic Portfolio · Sample scholarly content intended for customization.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://www.dypcoei.edu.in/incubation-centre/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#CFC9C2] hover:text-white underline underline-offset-4 transition-colors"
              >
                DYPCOEI Incubation Centre
              </a>
              <span aria-hidden="true">·</span>
              <Link to="/contact" className="text-[#CFC9C2] hover:text-white transition-colors">
                Academic Enquiries
              </Link>
            </div>
          </div>
        </div>
      </footer>

      {/* Functional Back to Top Button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to Top"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
            className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 px-3.5 py-2.5 bg-[#181619]/95 hover:bg-[#8B1E32] text-[#F5F2EB] hover:text-white border border-white/20 hover:border-[#C83E4D] rounded-sm shadow-lg backdrop-blur-sm text-xs font-mono tracking-wider transition-colors duration-200 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C83E4D]"
          >
            <ArrowUp className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Back to Top</span>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
