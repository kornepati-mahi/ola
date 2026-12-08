import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, BadgeCheck, Instagram, Play } from 'lucide-react';

const EDITORIAL_EASE = [0.16, 1, 0.3, 1];
const INSTAGRAM_PROFILE_URL = 'https://www.instagram.com/olaelectric/';
const INSTAGRAM_REELS_URL = 'https://www.instagram.com/olaelectric/reels/';

const REELS = [
  {
    id: 'reel-1',
    badge: 'REEL 1',
    duration: '0:14',
    category: 'Futurefactory Studio',
    title: 'Crimson Red lacquer sculpted under warm rim lighting',
    image: '/images/reels/reel-1.jpg',
    href: INSTAGRAM_REELS_URL,
  },
  {
    id: 'reel-2',
    badge: 'REEL 2',
    duration: '0:18',
    category: 'Night Optics',
    title: 'Twin-beam Pearl White DRL in studio motion',
    image: '/images/reels/reel-2.jpg',
    href: INSTAGRAM_REELS_URL,
  },
  {
    id: 'reel-3',
    badge: 'REEL 3',
    duration: '0:12',
    category: 'MoveOS Cockpit',
    title: '7-inch touch telemetry cluster ready before sunrise',
    image: '/images/reels/reel-3.jpg',
    href: INSTAGRAM_REELS_URL,
  },
  {
    id: 'reel-4',
    badge: 'REEL 4',
    duration: '0:21',
    category: 'Gen-3 Drivetrain',
    title: 'Mid-drive MCU & cast-alloy swingarm in motion',
    image: '/images/reels/reel-4.jpg',
    href: INSTAGRAM_REELS_URL,
  },
];

export default function InstagramReelsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="community"
      aria-label="OLA Electric on Instagram"
      className="relative overflow-hidden bg-[#060606] py-16 md:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(50% 45% at 50% 20%, rgba(221, 42, 123, 0.07), rgba(201, 160, 92, 0.05) 48%, transparent 78%)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 md:px-12">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
          className="card p-4 sm:p-8 lg:p-10"
        >
          {/* Instagram Profile Header Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-6 sm:gap-5 sm:pb-7">
            <a
              href={INSTAGRAM_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-w-0 items-center gap-3.5 focus-visible:outline-none sm:gap-4"
            >
              {/* Instagram gradient ring around OLA monogram */}
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] p-[2.5px] shadow-[0_10px_28px_-8px_rgba(221,42,123,0.5)] transition-transform duration-300 group-hover:scale-105">
                <span className="grid h-full w-full place-items-center rounded-full border border-[#0B0B0C] bg-[#0B0B0C] font-display text-sm font-bold tracking-[0.06em] text-gold-300">
                  OLA
                </span>
              </span>

              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="font-display text-lg font-semibold tracking-[-0.02em] text-[#FDFBF7] transition-colors group-hover:text-gold-300 sm:text-xl">
                    olaelectric
                  </span>
                  <BadgeCheck
                    size={16}
                    aria-hidden="true"
                    className="shrink-0 text-[#3897F0]"
                  />
                </div>
                <p className="text-[12px] font-medium text-white/45">
                  @olaelectric · Instagram
                </p>
                <p className="mt-1 text-[13px] leading-snug text-white/65">
                  Futurefactory stories, studio launches &amp; rider reels across India.
                </p>
              </div>
            </a>

            {/* Primary Instagram Actions */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={INSTAGRAM_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F58529] via-[#DD2A7B] to-[#8134AF] px-5 py-2.5 text-[12px] font-semibold tracking-[0.06em] text-white shadow-[0_12px_30px_-10px_rgba(221,42,123,0.7)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110"
              >
                <Instagram size={15} strokeWidth={2.2} />
                <span>Follow</span>
              </a>

              <a
                href={INSTAGRAM_REELS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 text-[12px] font-semibold tracking-[0.06em] text-[#FDFBF7] transition-all duration-300 hover:-translate-y-0.5 hover:border-gold-400/60 hover:bg-white/[0.08] hover:text-gold-300"
              >
                <Play size={12} className="fill-current" />
                <span>View Reels</span>
              </a>
            </div>
          </div>

          {/* 4-Column Vertical Reels Showcase */}
          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {REELS.map((reel, idx) => (
              <motion.a
                key={reel.id}
                href={reel.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${reel.title} — Open Ola Electric Reels on Instagram`}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.65, delay: idx * 0.06, ease: EDITORIAL_EASE }}
                className="group relative mx-auto block aspect-[4/5] w-full max-w-[340px] overflow-hidden rounded-2xl border border-white/[0.1] bg-[#08080A] transition-all duration-500 ease-editorial hover:-translate-y-1 hover:border-gold-400/55 hover:shadow-glow-soft sm:aspect-[9/13] sm:max-w-none"
              >
                <img
                  src={reel.image}
                  alt={reel.title}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-editorial group-hover:scale-105"
                />

                {/* Top + Bottom Legibility Gradients */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-[#050506]/95"
                />

                {/* Top Reel Indicator & Duration */}
                <div className="absolute inset-x-3.5 top-3.5 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/55 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#FDFBF7] backdrop-blur-md">
                    <Play size={9} className="fill-current text-gold-300" />
                    {reel.badge}
                  </span>
                  <span className="rounded-full border border-white/15 bg-black/55 px-2.5 py-1 text-[10px] font-semibold tabular-nums text-white/90 backdrop-blur-md">
                    {reel.duration}
                  </span>
                </div>

                {/* Centered Play Button */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 grid place-items-center"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-white/95 text-[#0B0B0C] shadow-[0_14px_34px_rgba(0,0,0,0.65)] transition-all duration-300 group-hover:scale-110 group-hover:bg-gold-200">
                    <Play size={18} className="ml-0.5 fill-current" />
                  </span>
                </div>

                {/* Bottom Caption & Redirect Hint */}
                <div className="absolute inset-x-4 bottom-4 text-left">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-300">
                    {reel.category}
                  </p>
                  <h3 className="mt-1 font-display text-[15px] font-semibold leading-snug text-[#FDFBF7]">
                    {reel.title}
                  </h3>
                  <span className="mt-2 inline-flex items-center gap-1 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-gold-200 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <span>Watch Reel</span>
                    <ArrowUpRight size={12} />
                  </span>
                </div>
              </motion.a>
            ))}
          </div>

          {/* Bottom Community Note & Primary Profile Button */}
          <div className="mt-8 flex flex-col items-center gap-4 border-t border-white/[0.08] pt-7 text-center">
            <p className="inline-flex flex-wrap items-center justify-center gap-2 text-[13px] text-white/55">
              <Instagram size={14} className="shrink-0 text-[#DD2A7B]" />
              <span>
                Enjoying our showcase? Follow{' '}
                <a
                  href={INSTAGRAM_PROFILE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#FDFBF7] underline decoration-white/25 underline-offset-4 transition-colors hover:text-gold-300 hover:decoration-gold-300"
                >
                  @olaelectric
                </a>{' '}
                for studio builds, city rides &amp; Gen-3 stories.
              </span>
            </p>

            <a
              href={INSTAGRAM_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <span>Visit Our Profile</span>
              <ArrowRight size={15} strokeWidth={2.3} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
