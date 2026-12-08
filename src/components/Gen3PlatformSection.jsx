import { motion, useReducedMotion } from 'framer-motion';

const EDITORIAL_EASE = [0.16, 1, 0.3, 1];

export default function Gen3PlatformSection() {
  const prefersReducedMotion = useReducedMotion();

  const cardMotion = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.18 },
          transition: { duration: 0.8, delay, ease: EDITORIAL_EASE },
        };

  return (
    <section
      id="gen3"
      className="relative overflow-hidden bg-[#060606] py-20 md:py-28"
    >
      {/* Subtle Ambient Gold Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(55% 45% at 50% 35%, rgba(201, 160, 92, 0.07), transparent 72%)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 md:px-12">
        {/* Section Title */}
        <motion.div {...cardMotion(0)} className="mb-10 md:mb-12">
          <div className="inline-flex items-center gap-3">
            <span className="h-[1px] w-8 bg-gold-400/80" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-gold-300">
              Next-Generation Hardware
            </span>
          </div>
          <h2 className="mt-4 font-display text-[clamp(2.1rem,4.5vw,3.6rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-[#FDFBF7]">
            The all-new <span className="gradient-text">Gen-3 platform</span>
          </h2>
        </motion.div>

        {/* 5-Card Bento Grid */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Card 1: Full Width Hero Banner — Mid-drive Motor with integrated MCU */}
          <motion.article
            {...cardMotion(0.05)}
            className="group relative min-h-[280px] overflow-hidden rounded-3xl border border-white/10 bg-[#0A0B0D] shadow-card transition-colors duration-500 hover:border-gold-400/35 sm:min-h-[380px] lg:col-span-12 lg:min-h-[410px]"
          >
            <img
              src="/images/gen3/gen3-motor.jpg"
              alt="Gen-3 Mid-drive Motor with integrated MCU cutaway"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-right contrast-[1.06] transition-transform duration-1000 ease-editorial group-hover:scale-[1.03]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0A0B0D]/95 via-[#0A0B0D]/75 to-[#0A0B0D]/15 sm:via-[#0A0B0D]/35 sm:to-transparent" />

            <div className="relative z-10 max-w-md p-5 sm:p-10 lg:p-12">
              <span className="inline-block rounded-full border border-gold-400/30 bg-gold-400/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-300">
                01 · Core Propulsion
              </span>
              <h3 className="mt-4 font-display text-2xl font-semibold leading-tight tracking-[-0.025em] text-[#FDFBF7] sm:text-4xl">
                Mid-drive Motor with integrated MCU
              </h3>
              <p className="mt-3 text-[15px] text-white/65 sm:text-base">
                Efficient. Reliable. Durable
              </p>
            </div>
          </motion.article>

          {/* Card 2: Middle Left — ABS */}
          <motion.article
            {...cardMotion(0.1)}
            className="group relative min-h-[290px] overflow-hidden rounded-3xl border border-white/10 bg-[#0A0B0D] shadow-card transition-colors duration-500 hover:border-gold-400/35 sm:min-h-[370px] lg:col-span-6"
          >
            <img
              src="/images/gen3/gen3-abs.jpg"
              alt="Dual-channel ABS cutaway"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-right contrast-[1.06] transition-transform duration-1000 ease-editorial group-hover:scale-[1.03]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0A0B0D]/95 via-[#0A0B0D]/70 to-[#0A0B0D]/15 sm:via-[#0A0B0D]/35 sm:to-transparent" />

            <div className="relative z-10 max-w-[260px] p-5 sm:p-9">
              <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-400">
                02 · Active Safety
              </span>
              <h3 className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] text-[#FDFBF7] sm:text-4xl">
                ABS
              </h3>
              <p className="mt-3 text-[14px] leading-relaxed text-white/65">
                Advanced electronics and software-led anti-lock braking for better safety
              </p>
            </div>
          </motion.article>

          {/* Card 3: Middle Right — Brake-by-Wire */}
          <motion.article
            {...cardMotion(0.14)}
            className="group relative min-h-[290px] overflow-hidden rounded-3xl border border-white/10 bg-[#0A0B0D] shadow-card transition-colors duration-500 hover:border-gold-400/35 sm:min-h-[370px] lg:col-span-6"
          >
            <img
              src="/images/gen3/gen3-brake-by-wire.jpg"
              alt="Brake-by-Wire patented sensor harness cutaway"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-right contrast-[1.06] transition-transform duration-1000 ease-editorial group-hover:scale-[1.03]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0A0B0D]/95 via-[#0A0B0D]/70 to-[#0A0B0D]/15 sm:via-[#0A0B0D]/35 sm:to-transparent" />

            <div className="relative z-10 max-w-[290px] p-5 sm:p-9">
              <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-400">
                03 · Smart Regen
              </span>
              <h3 className="mt-3 font-display text-2xl font-semibold leading-tight tracking-[-0.025em] text-[#FDFBF7] sm:text-3xl">
                Brake-by-Wire technology with patented sensors
              </h3>
              <p className="mt-3 text-[14px] leading-relaxed text-white/65">
                For higher range and improved safety
              </p>
            </div>
          </motion.article>

          {/* Card 4: Bottom Left — MoveOS 5 */}
          <motion.article
            {...cardMotion(0.18)}
            className="group relative min-h-[320px] overflow-hidden rounded-3xl border border-white/10 bg-[#0A0B0D] shadow-card transition-colors duration-500 hover:border-gold-400/35 sm:min-h-[420px] lg:col-span-5"
          >
            <img
              src="/images/gen3/gen3-moveos.jpg"
              alt="MoveOS 5 handlebar digital cockpit cluster"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-bottom contrast-[1.06] transition-transform duration-1000 ease-editorial group-hover:scale-[1.03]"
            />
            <div className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-gradient-to-b from-[#0A0B0D] via-[#0A0B0D]/80 to-transparent" />

            <div className="relative z-10 p-5 sm:p-9">
              <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-400">
                04 · Intelligence
              </span>
              <h3 className="mt-2.5 font-display text-2xl font-semibold tracking-[-0.025em] text-[#FDFBF7] sm:text-3xl">
                MoveOS 5
              </h3>
              <p className="mt-2.5 max-w-sm text-[13.5px] leading-relaxed text-white/65">
                Your ride comes with the latest MoveOS 5 upgrade and features like Road
                trip, Live location Sharing, Smart Park, Smart Watch and much more
              </p>
            </div>
          </motion.article>

          {/* Card 5: Bottom Right — New and improved Design */}
          <motion.article
            {...cardMotion(0.22)}
            className="group relative min-h-[320px] overflow-hidden rounded-3xl border border-white/10 bg-[#0A0B0D] shadow-card transition-colors duration-500 hover:border-gold-400/35 sm:min-h-[420px] lg:col-span-7"
          >
            <img
              src="/images/gen3/gen3-design.jpg"
              alt="New and improved crimson red scooter design"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-right-bottom contrast-[1.07] saturate-[1.06] transition-transform duration-1000 ease-editorial group-hover:scale-[1.03]"
            />
            <div className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-[#0A0B0D] via-[#0A0B0D]/70 to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-[#0A0B0D]/85 via-[#0A0B0D]/30 to-transparent" />

            <div className="relative z-10 max-w-md p-5 sm:p-9">
              <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-400">
                05 · Aesthetics
              </span>
              <h3 className="mt-2.5 font-display text-2xl font-semibold tracking-[-0.025em] text-[#FDFBF7] sm:text-3xl">
                New and improved Design
              </h3>
              <p className="mt-2.5 text-[14px] leading-relaxed text-white/65">
                Improved seat ergonomics, front reflex reflectors, rim decals, sporty
                body decal and brand new colours
              </p>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
