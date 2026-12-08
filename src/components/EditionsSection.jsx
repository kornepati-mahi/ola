import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Play } from 'lucide-react';
import { EDITIONS } from '../data/scooterData';

const EDITORIAL_EASE = [0.16, 1, 0.3, 1];

export default function EditionsSection({ onJumpToChapter, onSelectEditionForBooking }) {
  const [{ index: selectedIndex, direction }, setSelection] = useState({
    index: 3, // Start spotlighted on Deep Ocean Blue or Crimson Red
    direction: 1,
  });
  const prefersReducedMotion = useReducedMotion();
  const active = EDITIONS[selectedIndex];

  const handleSelect = (nextIdx) => {
    setSelection((prev) => {
      if (prev.index === nextIdx) return prev;
      return {
        index: nextIdx,
        direction: nextIdx > prev.index ? 1 : -1,
      };
    });
  };

  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 56 : -56,
      opacity: 0,
      scale: 1.02,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (dir) => ({
      x: dir > 0 ? -56 : 56,
      opacity: 0,
      scale: 0.99,
    }),
  };

  return (
    <section
      id="editions"
      className="relative overflow-hidden bg-[#060606] py-20 md:py-28"
    >
      {/* Dynamic Room Spotlight synced to selected lacquer color */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-all duration-700"
        style={{
          background: `radial-gradient(56% 48% at 50% 42%, ${active.swatch}42, rgba(201, 160, 92, 0.05) 52%, transparent 78%)`,
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 md:px-12">
        {/* Centered Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="inline-flex items-center gap-3">
            <span
              aria-hidden="true"
              className="h-[1px] w-8 bg-gradient-to-r from-transparent to-gold-400/80"
            />
            <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-gold-300">
              03 · Studio Finishes
            </span>
            <span
              aria-hidden="true"
              className="h-[1px] w-8 bg-gradient-to-l from-transparent to-gold-400/80"
            />
          </div>

          <h2 className="mt-4 font-display text-[clamp(2.3rem,4.8vw,4rem)] font-semibold leading-[1.03] tracking-[-0.035em] text-[#FDFBF7]">
            Four curated <span className="gradient-text">editions.</span>
          </h2>

          <p className="mx-auto mt-3.5 max-w-xl text-[15px] leading-relaxed text-white/55 sm:text-base">
            Multi-coat studio pigments formulated to catch rim light across every
            sculpted body crease.
          </p>
        </motion.div>

        {/* Seamless Borderless Hero Paint Spotlight */}
        <div className="relative mx-auto mt-6 max-w-5xl">
          <div
            className="relative aspect-[16/9] w-full overflow-hidden"
            style={{
              WebkitMaskImage:
                'radial-gradient(ellipse 68% 86% at 50% 48%, #000 52%, rgba(0,0,0,0.65) 72%, transparent 96%)',
              maskImage:
                'radial-gradient(ellipse 68% 86% at 50% 48%, #000 52%, rgba(0,0,0,0.65) 72%, transparent 96%)',
            }}
          >
            <AnimatePresence initial={false} custom={direction} mode="sync">
              <motion.div
                key={active.id}
                custom={direction}
                variants={prefersReducedMotion ? undefined : slideVariants}
                initial={prefersReducedMotion ? { opacity: 1 } : 'enter'}
                animate={prefersReducedMotion ? { opacity: 1 } : 'center'}
                exit={prefersReducedMotion ? { opacity: 0 } : 'exit'}
                transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
                className="absolute inset-0"
              >
                <img
                  src={active.frame}
                  alt={`OLA Electric Scooter in ${active.name}`}
                  className="h-full w-full object-contain object-center contrast-[1.07] saturate-[1.06]"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Tactile Metallic Paint Spheres & Active Edition Details (cleanly below bike) */}
          <div className="relative z-20 mt-4 flex flex-col items-center text-center">
            {/* 4 Glossy Paint Swatch Orbs */}
            <div
              role="tablist"
              aria-label="Select studio finish"
              className="inline-flex items-center gap-4 rounded-full border border-white/15 bg-[#0B0B0C]/85 px-5 py-3 shadow-[0_20px_50px_rgba(0,0,0,0.85)] backdrop-blur-xl"
            >
              {EDITIONS.map((edition, idx) => {
                const isSelected = idx === selectedIndex;
                return (
                  <button
                    key={edition.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={edition.name}
                    onClick={() => handleSelect(idx)}
                    className={`group relative h-8 w-8 rounded-full transition-all duration-300 sm:h-9 sm:w-9 ${isSelected
                        ? 'scale-110 ring-2 ring-gold-300 ring-offset-[3px] ring-offset-[#0B0B0C]'
                        : 'opacity-75 hover:scale-105 hover:opacity-100'
                      }`}
                    style={{
                      backgroundColor: edition.swatch,
                      boxShadow: isSelected ? `0 0 24px ${edition.swatch}90` : undefined,
                    }}
                  >
                    {/* Metallic specular sheen */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-full"
                      style={{
                        background:
                          'radial-gradient(circle at 32% 28%, rgba(255,255,255,0.52), rgba(255,255,255,0) 58%)',
                      }}
                    />
                  </button>
                );
              })}
            </div>

            {/* Active Edition Title, Trim & Actions */}
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
                transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                className="mt-6 max-w-xl"
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-300">
                  {active.code} · {active.specs[1]?.value}
                </p>
                <h3 className="mt-1.5 font-display text-3xl font-semibold tracking-[-0.03em] text-[#FDFBF7] sm:text-4xl">
                  {active.name}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-white/60">
                  {active.summary}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3.5">
              <button
                type="button"
                onClick={() => onSelectEditionForBooking(active.name)}
                className="btn-primary"
              >
                <span>Reserve {active.name}</span>
                <ArrowUpRight size={14} strokeWidth={2.4} />
              </button>
              <button
                type="button"
                onClick={() => onJumpToChapter(active.anchorProgress)}
                className="btn-ghost"
              >
                <Play size={13} />
                <span>View in 360° Film</span>
              </button>
            </div>
          </div>
        </div>

        {/* 4-Up Interactive Visual Lookbook Strip */}
        <div className="mt-10 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-4 lg:grid-cols-4">
          {EDITIONS.map((edition, idx) => {
            const isSelected = idx === selectedIndex;
            return (
              <button
                key={edition.id}
                type="button"
                onClick={() => handleSelect(idx)}
                className={`group relative overflow-hidden rounded-2xl border text-left transition-all duration-500 ease-editorial ${isSelected
                    ? '-translate-y-1 border-gold-400/60 bg-white/[0.05] shadow-glow-soft'
                    : 'border-white/[0.08] bg-white/[0.02] opacity-70 hover:border-white/25 hover:opacity-100'
                  }`}
              >
                <div className="relative aspect-video w-full overflow-hidden bg-[#08080A]">
                  <img
                    src={edition.frame}
                    alt={edition.name}
                    loading="lazy"
                    className="h-full w-full object-cover object-center contrast-[1.06] saturate-[1.05] transition-transform duration-700 ease-editorial group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060606]/90 via-transparent to-transparent" />
                </div>

                <div className="flex items-center justify-between gap-2 px-3 py-3 sm:px-4 sm:py-3.5">
                  <div className="min-w-0">
                    <p className="truncate font-display text-sm font-semibold text-[#FDFBF7]">
                      {edition.name}
                    </p>
                    <p className="truncate text-[10.5px] text-white/45">
                      {edition.specs[0]?.value}
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="h-3 w-3 shrink-0 rounded-full border border-white/30"
                    style={{ backgroundColor: edition.swatch }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
