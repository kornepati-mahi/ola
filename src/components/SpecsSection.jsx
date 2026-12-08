import { useCallback, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  BatteryCharging,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Disc3,
  Gauge,
} from 'lucide-react';
import { SPEC_GROUPS } from '../data/scooterData';
import InstrumentDial from './InstrumentDial';
import { navigateToSection } from '../utils/navigation';

const EDITORIAL_EASE = [0.16, 1, 0.3, 1];

const SYSTEMS = [
  {
    id: 'powertrain',
    shortName: 'Powertrain',
    icon: Gauge,
    stat: '11',
    unit: 'kW',
    statLabel: 'Peak Hub Output',
    image: '/frames/frame-0075.jpg',
    aura: 'rgba(20, 89, 60, 0.34)',
    caption:
      'Rear hub electric drive delivering instant, zero-lag torque across four distinct ride modes.',
    dials: [
      { value: '11', unit: 'kW', label: 'Peak Output', ratio: 0.92 },
      { value: '2.6', unit: 's', label: '0–40 Launch', ratio: 0.94 },
      { value: '120', unit: 'km/h', label: 'Top Speed', ratio: 0.88 },
    ],
  },
  {
    id: 'battery',
    shortName: 'Battery',
    icon: BatteryCharging,
    stat: '195',
    unit: 'km',
    statLabel: 'Certified IDC Range',
    image: '/frames/frame-0144.jpg',
    aura: 'rgba(237, 232, 224, 0.16)',
    caption:
      'Floorboard-mounted lithium-ion pack sealed to IP67 for a low, balanced centre of gravity.',
    dials: [
      { value: '195', unit: 'km', label: 'IDC Range', ratio: 0.96 },
      { value: '4.0', unit: 'kWh', label: 'IP67 Core', ratio: 0.9 },
      { value: '45', unit: 'min', label: '0–80% Charge', ratio: 0.82 },
    ],
  },
  {
    id: 'chassis',
    shortName: 'Chassis',
    icon: Disc3,
    stat: '220',
    unit: 'mm',
    statLabel: 'Ventilated Front Disc',
    image: '/frames/frame-0192.jpg',
    aura: 'rgba(15, 76, 117, 0.36)',
    caption:
      'Tubular hybrid frame, hydraulic telescopic forks and twin gas-charged rear dampers.',
    dials: [
      { value: '220', unit: 'mm', label: 'Front Rotor', ratio: 0.92 },
      { value: '2', unit: 'x', label: 'Rear Dampers', ratio: 0.88 },
      { value: '95', unit: '%', label: 'CBS Balance', ratio: 0.95 },
    ],
  },
  {
    id: 'cockpit',
    shortName: 'Cockpit',
    icon: Cpu,
    stat: '7"',
    unit: 'TFT',
    statLabel: 'MoveOS Touch Cluster',
    image: '/frames/frame-0098.jpg',
    aura: 'rgba(201, 160, 92, 0.28)',
    caption:
      'High-contrast capacitive display, proximity unlock and signature twin-beam LED optics.',
    dials: [
      { value: '7', unit: '"', label: 'Touch TFT', ratio: 0.94 },
      { value: '34', unit: 'L', label: 'Under-Seat Boot', ratio: 0.86 },
      { value: '100', unit: '%', label: 'All-LED Optics', ratio: 1.0 },
    ],
  },
];

export default function SpecsSection() {
  const prefersReducedMotion = useReducedMotion();
  const [{ index: activeIndex, direction }, setState] = useState({
    index: 0,
    direction: 1,
  });

  const activeGroup = SPEC_GROUPS[activeIndex];
  const activeSystem = SYSTEMS[activeIndex];
  const ActiveIcon = activeSystem.icon;

  const select = useCallback((nextIdx) => {
    setState((prev) => {
      const normalized = (nextIdx + SYSTEMS.length) % SYSTEMS.length;
      if (normalized === prev.index) return prev;
      return {
        index: normalized,
        direction: normalized > prev.index ? 1 : -1,
      };
    });
  }, []);

  const imageSlideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 48 : -48,
      opacity: 0,
      scale: 1.02,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (dir) => ({
      x: dir > 0 ? -48 : 48,
      opacity: 0,
      scale: 0.99,
    }),
  };

  return (
    <section
      id="specs"
      className="relative overflow-hidden bg-[#060606] py-20 md:py-28"
    >
      {/* Dynamic Ambient Aura synced to selected system */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-all duration-700"
        style={{
          background: `radial-gradient(50% 48% at 26% 58%, ${activeSystem.aura}, rgba(201, 160, 92, 0.04) 55%, transparent 78%)`,
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 md:px-12">
        {/* Centered Editorial Header */}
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
              02 · Technical Specifications
            </span>
            <span
              aria-hidden="true"
              className="h-[1px] w-8 bg-gradient-to-l from-transparent to-gold-400/80"
            />
          </div>

          <h2 className="mt-4 font-display text-[clamp(2.3rem,4.8vw,4rem)] font-semibold leading-[1.03] tracking-[-0.035em] text-[#FDFBF7]">
            Measured <span className="gradient-text">engineering.</span>
          </h2>

          <p className="mx-auto mt-3.5 max-w-xl text-[15px] leading-relaxed text-white/55 sm:text-base">
            Explore each core system—every mechanical and software subsystem calibrated
            as one architecture.
          </p>
        </motion.div>

        {/* Top 4 Selector Grid Tabs */}
        <div
          role="tablist"
          aria-label="Specification systems"
          className="mt-10 grid grid-cols-2 gap-2.5 sm:mt-12 sm:gap-3 lg:grid-cols-4 lg:gap-4"
        >
          {SYSTEMS.map((system, idx) => {
            const Icon = system.icon;
            const isActive = idx === activeIndex;
            return (
              <button
                key={system.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => select(idx)}
                className={`group relative overflow-hidden rounded-2xl border p-3.5 text-left transition-all duration-500 ease-editorial sm:p-5 ${
                  isActive
                    ? 'border-gold-400/60 bg-gradient-to-b from-gold-400/[0.14] via-white/[0.03] to-transparent shadow-glow-soft'
                    : 'border-white/[0.08] bg-white/[0.025] hover:border-white/25 hover:bg-white/[0.05]'
                }`}
              >
                {isActive && !prefersReducedMotion && (
                  <motion.span
                    layoutId="specs-grid-topbar"
                    transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
                    className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500"
                  />
                )}

                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`grid h-9 w-9 place-items-center rounded-xl border transition-colors duration-300 ${
                      isActive
                        ? 'border-gold-400 bg-gold-400 text-[#12100B]'
                        : 'border-white/10 bg-white/[0.04] text-gold-300 group-hover:border-gold-400/40'
                    }`}
                  >
                    <Icon size={16} strokeWidth={1.9} />
                  </span>
                  <span
                    className={`text-[10px] font-semibold tabular-nums tracking-[0.2em] ${
                      isActive ? 'text-gold-300' : 'text-white/30'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                </div>

                <p className="mt-4 font-display text-base font-semibold text-[#FDFBF7] sm:text-lg">
                  {system.shortName}
                </p>
                <p className="mt-0.5 text-[12px] font-medium tabular-nums text-white/50">
                  {system.stat} {system.unit} · {system.statLabel}
                </p>
              </button>
            );
          })}
        </div>

        {/* Equal-Height Split Stage: Left Uncropped Bike | Right Sweeping Instrument Dials & Specs */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* LEFT SIDE: Uncropped Studio Showcase */}
          <div className="lg:col-span-6">
            <div className="card flex h-full flex-col justify-between overflow-hidden bg-[#060606]">
              {/* Top Studio Header Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] px-4 py-3.5 sm:px-6 sm:py-4">
                <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-300">
                  <ActiveIcon size={14} />
                  <span>
                    0{activeIndex + 1} · {activeSystem.shortName}
                  </span>
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/45">
                  Full HD Studio View
                </span>
              </div>

              {/* Flex-1 Seamless Uncropped 16:9 Scooter Viewport */}
              <div className="relative flex min-h-[260px] flex-1 items-center justify-center overflow-hidden bg-[#060606] sm:min-h-[340px]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 transition-all duration-700"
                  style={{
                    background: `radial-gradient(65% 65% at 50% 50%, ${activeSystem.aura}, transparent 76%)`,
                  }}
                />

                <AnimatePresence initial={false} custom={direction} mode="sync">
                  <motion.div
                    key={activeSystem.id}
                    custom={direction}
                    variants={prefersReducedMotion ? undefined : imageSlideVariants}
                    initial={prefersReducedMotion ? { opacity: 1 } : 'enter'}
                    animate={prefersReducedMotion ? { opacity: 1 } : 'center'}
                    exit={prefersReducedMotion ? { opacity: 0 } : 'exit'}
                    transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <div
                      className="relative aspect-[16/9] w-full overflow-hidden"
                      style={{
                        WebkitMaskImage:
                          'radial-gradient(ellipse 76% 86% at 50% 50%, #000 58%, rgba(0,0,0,0.65) 78%, transparent 98%)',
                        maskImage:
                          'radial-gradient(ellipse 76% 86% at 50% 50%, #000 58%, rgba(0,0,0,0.65) 78%, transparent 98%)',
                      }}
                    >
                      <img
                        src={activeSystem.image}
                        alt={`${activeGroup.category} studio view`}
                        className="h-full w-full object-contain object-center contrast-[1.07] saturate-[1.06]"
                      />
                    </div>
                  </motion.div>
                </AnimatePresence>

                {!prefersReducedMotion && (
                  <motion.div
                    key={`sweep-${activeSystem.id}`}
                    aria-hidden="true"
                    initial={{ left: '-12%', opacity: 0 }}
                    animate={{ left: '108%', opacity: [0, 0.7, 0] }}
                    transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
                    className="pointer-events-none absolute inset-y-0 z-10 w-24 bg-gradient-to-r from-transparent via-gold-200/20 to-transparent"
                  />
                )}
              </div>

              {/* Bottom Studio Controls Bar */}
              <div className="flex items-center justify-between gap-3 border-t border-white/[0.08] px-4 py-3.5 sm:px-6 sm:py-4">
                <p className="min-w-0 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/55 sm:tracking-[0.16em]">
                  <span className="text-gold-300">
                    {activeSystem.stat} {activeSystem.unit}
                  </span>{' '}
                  · {activeSystem.statLabel}
                </p>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous system"
                    onClick={() => select(activeIndex - 1)}
                    className="grid h-8 w-8 place-items-center rounded-full border border-white/15 bg-white/[0.03] text-white/75 transition-colors hover:border-gold-400/60 hover:text-gold-300"
                  >
                    <ChevronLeft size={15} />
                  </button>
                  <button
                    type="button"
                    aria-label="Next system"
                    onClick={() => select(activeIndex + 1)}
                    className="grid h-8 w-8 place-items-center rounded-full border border-white/15 bg-white/[0.03] text-white/75 transition-colors hover:border-gold-400/60 hover:text-gold-300"
                  >
                    <ChevronRight size={15} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: Hairline Sweeping Instrument Dials & Spec Grid */}
          <div className="card flex h-full flex-col justify-between p-4 sm:p-6 md:p-8 lg:col-span-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSystem.id}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
                className="flex h-full flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-white/10 pb-4">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-400">
                        System 0{activeIndex + 1} · {activeSystem.shortName}
                      </p>
                      <h3 className="mt-1 font-display text-2xl font-semibold tracking-[-0.025em] text-[#FDFBF7]">
                        {activeGroup.category}
                      </h3>
                    </div>
                  </div>

                  <p className="mt-3.5 text-[14px] leading-relaxed text-white/60">
                    {activeSystem.caption}
                  </p>

                  {/* 3 Sweeping Hairline Mechanical Instrument Dials */}
                  <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3">
                    {activeSystem.dials.map((dial, idx) => (
                      <div
                        key={`${activeSystem.id}-${dial.label}`}
                        className={
                          idx === 2
                            ? 'col-span-2 mx-auto w-full max-w-[180px] sm:col-span-1 sm:max-w-none'
                            : ''
                        }
                      >
                        <InstrumentDial
                          value={dial.value}
                          unit={dial.unit}
                          label={dial.label}
                          ratio={dial.ratio}
                          delay={idx * 0.08}
                        />
                      </div>
                    ))}
                  </div>

                  {/* Staggered 2x2 Spec Rows */}
                  <dl className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {activeGroup.items.map((item, idx) => (
                      <motion.div
                        key={item.label}
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.4,
                          delay: 0.08 + idx * 0.05,
                          ease: EDITORIAL_EASE,
                        }}
                        className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-3.5 transition-colors duration-300 hover:border-gold-400/35 hover:bg-white/[0.04]"
                      >
                        <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white/45">
                          {item.label}
                        </dt>
                        <dd className="mt-1 font-display text-[14px] font-semibold leading-snug text-[#FDFBF7]">
                          {item.value}
                        </dd>
                      </motion.div>
                    ))}
                  </dl>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/40">
                    Standard Urban Homologation
                  </span>
                  <a
                    href="/contact"
                    onClick={(e) => navigateToSection('contact', e)}
                    className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-300 transition-colors hover:text-gold-200"
                  >
                    <span>Book Studio Walkthrough</span>
                    <ArrowUpRight size={13} strokeWidth={2.2} />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
