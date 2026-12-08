import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Menu, Phone, X, Zap } from 'lucide-react';
import { NAV_LINKS, STUDIO_CONTACT } from '../data/scooterData';
import { navigateToSection } from '../utils/navigation';

const EDITORIAL_EASE = [0.16, 1, 0.3, 1];

export default function Navbar() {
  const prefersReducedMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.id);

    const updateNavState = () => {
      const y = window.scrollY;
      setScrolled(y > 40);

      const probe = y + window.innerHeight * 0.35;
      let current = sectionIds[0] || 'home';

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && probe >= el.offsetTop) {
          current = id;
        }
      }

      if (window.innerHeight + y >= document.documentElement.scrollHeight - 80) {
        current = sectionIds[sectionIds.length - 1] || current;
      }

      setActiveSection(current);
    };

    updateNavState();
    window.addEventListener('scroll', updateNavState, { passive: true });
    window.addEventListener('resize', updateNavState);
    return () => {
      window.removeEventListener('scroll', updateNavState);
      window.removeEventListener('resize', updateNavState);
    };
  }, []);

  const handleLinkClick = (id, event) => {
    setActiveSection(id);
    setMobileOpen(false);
    navigateToSection(id, event);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 flex h-[72px] items-center transition-colors duration-500 ease-editorial ${scrolled
          ? 'border-b border-white/[0.1] bg-[#060606]/90 shadow-[0_20px_50px_-24px_rgba(0,0,0,0.95)] backdrop-blur-xl'
          : 'border-b border-white/[0.06] bg-[#060606]/95'
        }`}
    >
      <div className="flex w-full items-center justify-between gap-3 px-4 sm:gap-6 sm:px-6 md:px-10 lg:px-14">
        {/* Stacked Typographic Logo — Far Left */}
        <a
          href="/"
          onClick={(e) => handleLinkClick('home', e)}
          aria-label="OLA Electric home"
          className="group relative flex shrink-0 flex-col leading-none"
        >
          <span className="text-[10px] font-medium lowercase tracking-[0.14em] text-white/65">
            ola
          </span>
          <span className="mt-0.5 flex items-center gap-1 font-display text-[24px] font-bold lowercase leading-none tracking-[-0.04em] text-[#FDFBF7]">
            <span>electric</span>
            <Zap
              size={14}
              strokeWidth={2.2}
              className="-mt-0.5 text-gold-400 transition-transform duration-500 ease-editorial group-hover:scale-110"
            />
          </span>
        </a>

        {/* Right-Aligned Nav Links + Pill Actions (leaving clean gap on left) */}
        <div className="ml-auto flex items-center gap-6 xl:gap-9">
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 lg:flex xl:gap-8"
          >
            {NAV_LINKS.map((link) => {
              const id = link.id;
              const isActive = activeSection === id;
              const hasAccentMark = id === 'editions';

              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleLinkClick(id, e)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-1.5 text-[14px] font-medium transition-colors duration-300 ${isActive ? 'text-gold-400' : 'text-white/85 hover:text-[#FDFBF7]'
                    }`}
                >
                  <span className="relative inline-flex items-center">
                    {link.label}
                    {hasAccentMark && (
                      <Zap
                        size={12}
                        strokeWidth={1.9}
                        aria-hidden="true"
                        className="ml-0.5 -mt-3 text-gold-400/90"
                      />
                    )}
                  </span>

                  <span
                    aria-hidden="true"
                    className={`absolute bottom-0 left-0 right-0 h-[2px] rounded-full bg-gold-400 transition-transform duration-300 ease-editorial origin-left ${isActive ? 'scale-x-100' : 'scale-x-0'
                      }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Right Pill Pair: Phone Outlined Pill + Solid Primary CTA Pill */}
          <div className="flex shrink-0 items-center gap-3">
            <a
              href={`tel:${STUDIO_CONTACT.phone.replace(/\s/g, '')}`}
              className="hidden items-center gap-2.5 rounded-full border border-white/20 bg-white/[0.04] py-1.5 pl-1.5 pr-4 text-[13px] font-semibold tabular-nums tracking-tight text-[#FDFBF7] transition-all duration-300 hover:border-gold-400/55 hover:bg-white/[0.08] sm:inline-flex"
            >
              <span className="grid h-7 w-7 place-items-center rounded-full bg-gold-200 text-[#12100B]">
                <Phone size={13} strokeWidth={2.2} />
              </span>
              <span>{STUDIO_CONTACT.phone}</span>
            </a>

            <a
              href="/contact"
              onClick={(e) => handleLinkClick('contact', e)}
              className="hidden items-center gap-1.5 rounded-full bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500 px-5 py-2.5 text-[13px] font-semibold tracking-tight text-[#12100B] shadow-glow-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow-glow-gold md:inline-flex"
            >
              <span>Book Test Ride</span>
              <ArrowUpRight size={15} strokeWidth={2.25} />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-white/[0.05] text-[#EDE8E0] transition-colors hover:border-gold-400/60 hover:text-gold-300 lg:hidden"
            >
              {mobileOpen ? (
                <X size={18} strokeWidth={1.6} />
              ) : (
                <Menu size={18} strokeWidth={1.6} />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
            className="absolute inset-x-3 top-[78px] z-50 mx-auto max-w-lg overflow-hidden rounded-2xl border border-white/10 bg-[#0B0B0C]/95 p-4 shadow-card backdrop-blur-xl sm:inset-x-6 sm:p-5 lg:hidden"
          >
            <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
              {NAV_LINKS.map((link) => {
                const id = link.id;
                const isActive = activeSection === id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={(e) => handleLinkClick(id, e)}
                    className={`flex items-center justify-between rounded-xl px-3.5 py-3 text-[15px] font-medium transition-colors ${isActive
                        ? 'bg-gold-400/15 text-gold-300'
                        : 'text-white/80 hover:bg-white/[0.04] hover:text-white'
                      }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-gold-400" />
                    )}
                  </a>
                );
              })}

              <div className="mt-4 flex flex-col gap-3 border-t border-white/10 pt-4 sm:flex-row">
                <a
                  href={`tel:${STUDIO_CONTACT.phone.replace(/\s/g, '')}`}
                  className="inline-flex flex-1 items-center justify-center gap-2.5 rounded-full border border-white/20 bg-white/[0.04] py-2.5 text-[13px] font-semibold text-[#FDFBF7]"
                >
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-gold-200 text-[#12100B]">
                    <Phone size={12} strokeWidth={2.2} />
                  </span>
                  <span>{STUDIO_CONTACT.phone}</span>
                </a>
                <a
                  href="/contact"
                  onClick={(e) => handleLinkClick('contact', e)}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500 py-2.5 text-[13px] font-semibold text-[#12100B]"
                >
                  <span>Book Test Ride</span>
                  <ArrowUpRight size={15} strokeWidth={2.25} />
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
