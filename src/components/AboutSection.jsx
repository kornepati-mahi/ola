import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useAnimate, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useFrameSequence } from '../hooks/useFrameSequence';
import { navigateToSection } from '../utils/navigation';

const EDITORIAL_EASE = [0.16, 1, 0.3, 1];

const RIDE_MODES = [
  {
    id: 'eco',
    label: 'Eco',
    edition: 'OLA S1 X · Emerald Green',
    price: '₹ 99,999',
    rangeLabel: '195 km',
    speedLabel: '45 km/h',
    sprint: '4.8 s',
    frameRange: [48, 86], // Emerald Green frames 0049–0087
    framesPerSecond: 14, // Calm, relaxed cruise speed
    fallbackImage: '/frames/frame-0075.jpg',
    aura: 'rgba(255, 255, 255, 0.08)',
  },
  {
    id: 'normal',
    label: 'Normal',
    edition: 'OLA S1 Air · Pearl White',
    price: '₹ 1,14,999',
    rangeLabel: '155 km',
    speedLabel: '85 km/h',
    sprint: '3.6 s',
    frameRange: [87, 157], // Pearl White frames 0088–0158
    framesPerSecond: 20, // Smooth balanced daily pace
    fallbackImage: '/frames/frame-0144.jpg',
    aura: 'rgba(255, 255, 255, 0.1)',
  },
  {
    id: 'sport',
    label: 'Sport',
    edition: 'OLA S1 Pro · Ocean Blue',
    price: '₹ 1,34,999',
    rangeLabel: '125 km',
    speedLabel: '105 km/h',
    sprint: '3.0 s',
    frameRange: [158, 189], // Deep Ocean Blue frames 0159–0190
    framesPerSecond: 26, // Dynamic agile motion
    fallbackImage: '/frames/frame-0190.jpg',
    aura: 'rgba(255, 255, 255, 0.08)',
  },
  {
    id: 'hyper',
    label: 'Hyper',
    edition: 'OLA S1 Pro+ · Crimson Red',
    price: '₹ 1,49,999',
    rangeLabel: '110 km',
    speedLabel: '120 km/h',
    sprint: '2.6 s',
    frameRange: [0, 47], // Crimson Red frames 0001–0048
    framesPerSecond: 32, // High-tempo velocity motion
    fallbackImage: '/frames/frame-0001.jpg',
    aura: 'rgba(255, 255, 255, 0.11)',
  },
];

export default function AboutSection() {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const [glideScope, animateGlide] = useAnimate();

  const { getClosestFrameInRange, getExactFrame, prioritizeRange } = useFrameSequence();

  const [modeIndex, setModeIndex] = useState(0);
  const [isInView, setIsInView] = useState(true);
  const [hasLiveFrame, setHasLiveFrame] = useState(false);

  const hasLiveFrameRef = useRef(false);
  const progressPosRef = useRef(0); // Linear position in [0, span]
  const pingDirRef = useRef(1); // 1 = forward, -1 = reverse

  const activeMode = RIDE_MODES[modeIndex];

  // Prioritize active mode frames immediately so playback is smooth right away
  useEffect(() => {
    const [minIdx, maxIdx] = activeMode.frameRange;
    prioritizeRange(minIdx, maxIdx);
  }, [activeMode.frameRange, prioritizeRange]);

  const handleSelectMode = (nextIdx) => {
    if (nextIdx === modeIndex) return;
    const dir = nextIdx > modeIndex ? 1 : -1;
    setModeIndex(nextIdx);
    progressPosRef.current = 0;
    pingDirRef.current = 1;

    if (!prefersReducedMotion && glideScope.current) {
      animateGlide(
        glideScope.current,
        { x: [dir > 0 ? 72 : -72, 0], opacity: [0.45, 1] },
        { duration: 0.65, ease: EDITORIAL_EASE }
      );
    }
  };

  // Pause motion loop when scrolled offscreen
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => setIsInView(entry.isIntersecting));
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const drawBlendedFrame = useCallback(
    (exactPos) => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const [minIdx, maxIdx] = activeMode.frameRange;
      const baseOffset = Math.floor(exactPos);
      const nextOffset = Math.min(maxIdx - minIdx, baseOffset + 1);
      const frac = exactPos - baseOffset;

      const idxA = minIdx + baseOffset;
      const idxB = minIdx + nextOffset;

      const frameA =
        getExactFrame(idxA) || getClosestFrameInRange(idxA, minIdx, maxIdx);
      if (!frameA) return;

      const frameB = idxB !== idxA ? getExactFrame(idxB) : null;

      const ctx = canvas.getContext('2d', { alpha: false });
      if (!ctx) return;

      const width = canvas.width;
      const height = canvas.height;
      const imgW = frameA.width || 1920;
      const imgH = frameA.height || 1080;

      const scale = Math.max(width / imgW, height / imgH);
      const drawW = imgW * scale;
      const drawH = imgH * scale;
      const offsetX = (width - drawW) / 2;
      const offsetY = (height - drawH) / 2;

      ctx.globalAlpha = 1;
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'medium';
      ctx.drawImage(frameA, offsetX, offsetY, drawW, drawH);

      // Sub-frame crossfade blend eliminates steppy frame holds at 60fps
      if (frameB && frac > 0.02) {
        ctx.globalAlpha = frac;
        ctx.drawImage(frameB, offsetX, offsetY, drawW, drawH);
        ctx.globalAlpha = 1;
      }

      if (!hasLiveFrameRef.current) {
        hasLiveFrameRef.current = true;
        setHasLiveFrame(true);
      }
    },
    [activeMode.frameRange, getClosestFrameInRange, getExactFrame]
  );

  // Sync canvas dimensions (capped cleanly at 1920x1080 for zero GPU bottleneck)
  useEffect(() => {
    if (prefersReducedMotion) return undefined;

    const resizeCanvas = () => {
      const canvas = canvasRef.current;
      const stage = stageRef.current;
      if (!canvas || !stage) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const targetW = Math.min(1920, Math.max(1, Math.floor(stage.clientWidth * dpr)));
      const targetH = Math.min(1080, Math.max(1, Math.floor(stage.clientHeight * dpr)));

      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }
      drawBlendedFrame(progressPosRef.current);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    return () => window.removeEventListener('resize', resizeCanvas);
  }, [drawBlendedFrame, prefersReducedMotion]);

  // Smooth continuous 60fps triangle ping-pong playback (constant velocity, zero stall at ends)
  useEffect(() => {
    if (prefersReducedMotion || !isInView) return undefined;

    let rafId;
    let lastTime = performance.now();
    const [minIdx, maxIdx] = activeMode.frameRange;
    const span = maxIdx - minIdx;

    const loop = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      let nextPos =
        progressPosRef.current + pingDirRef.current * dt * activeMode.framesPerSecond;

      if (nextPos >= span) {
        nextPos = span - (nextPos - span);
        pingDirRef.current = -1;
      } else if (nextPos <= 0) {
        nextPos = -nextPos;
        pingDirRef.current = 1;
      }

      progressPosRef.current = Math.max(0, Math.min(span, nextPos));
      drawBlendedFrame(progressPosRef.current);

      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [activeMode.frameRange, activeMode.framesPerSecond, drawBlendedFrame, isInView, prefersReducedMotion]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden bg-black pt-14 pb-10 md:pt-16 md:pb-14"
    >
      {/* Subtle Dynamic Mode Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-all duration-700"
        style={{
          background: `radial-gradient(55% 50% at 50% 55%, ${activeMode.aura}, rgba(255, 255, 255, 0.02) 55%, transparent 80%)`,
        }}
      />

      {/* Centered Editorial Heading */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
        className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 md:px-12"
      >
        <div className="inline-flex items-center gap-3">
          <span
            aria-hidden="true"
            className="h-[1px] w-8 bg-gradient-to-r from-transparent to-white/75"
          />
          <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-neutral-300">
            01 · Ride Architecture
          </span>
          <span
            aria-hidden="true"
            className="h-[1px] w-8 bg-gradient-to-l from-transparent to-white/75"
          />
        </div>

        <h2 className="mt-5 font-display text-[clamp(2.4rem,5.2vw,4.35rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-white">
          Four electric <span className="gradient-text">ride modes.</span>
        </h2>

        <p className="mx-auto mt-4 max-w-lg text-[15px] leading-relaxed text-white/55 sm:text-base">
          From whisper-calm urban endurance to 11 kW instant launch power.
        </p>

        <div
          aria-hidden="true"
          className="mx-auto mt-6 h-[1px] w-24 bg-gradient-to-r from-transparent via-white/50 to-transparent"
        />
      </motion.div>

      {/* Full-Size Live 60fps Video-Like Studio Stage */}
      <div className="relative mt-6 w-full md:mt-8">
        <div
          ref={stageRef}
          className="relative aspect-[16/10] min-h-[230px] w-full overflow-hidden bg-black sm:aspect-[16/9] sm:min-h-[340px]"
        >
          {/* Instant Static Frame before first bitmap paint or reduced-motion fallback */}
          <img
            src={activeMode.fallbackImage}
            alt={`${activeMode.edition} in ${activeMode.label} mode`}
            className={`absolute inset-0 h-full w-full object-cover object-center contrast-[1.06] saturate-[1.05] transition-opacity duration-300 ${!prefersReducedMotion && hasLiveFrame ? 'opacity-0' : 'opacity-100'
              }`}
          />

          {/* Hardware-Accelerated Persistent Canvas */}
          {!prefersReducedMotion && (
            <div ref={glideScope} className="absolute inset-0">
              <canvas
                ref={canvasRef}
                className="block h-full w-full contrast-[1.06] saturate-[1.05]"
                aria-label={`${activeMode.label} driving mode motion sequence`}
              />
            </div>
          )}

          {/* Subtle Top & Bottom Studio Vignettes */}
          <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-12 bg-gradient-to-b from-black to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-36 bg-gradient-to-t from-black via-black/70 to-transparent" />

          {/* Desktop Compact Single Frosted Glass Control & Price Bar */}
          <div className="pointer-events-none absolute inset-x-0 bottom-5 z-20 hidden px-6 md:block md:bottom-8">
            <div className="pointer-events-auto mx-auto flex max-w-5xl items-center justify-between gap-4 rounded-full border border-white/20 bg-black/65 py-2 pl-5 pr-2 shadow-[0_18px_50px_rgba(0,0,0,0.85)] backdrop-blur-2xl">
              {/* Compact Variant + Price */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeMode.id}
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
                  transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                  className="flex items-center gap-3.5"
                >
                  <div>
                    <p className="text-[11px] font-medium text-white/60">
                      {activeMode.edition}
                    </p>
                    <p className="font-display text-lg font-bold tabular-nums leading-tight text-white">
                      {activeMode.price}
                    </p>
                  </div>
                  <span className="hidden h-7 w-[1px] bg-white/15 xl:block" />
                  <p className="hidden text-[11px] font-medium tabular-nums text-neutral-300 xl:block">
                    {activeMode.rangeLabel} · {activeMode.speedLabel} · {activeMode.sprint}
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* Small Simple Mode Pill Buttons */}
              <div
                role="tablist"
                aria-label="OLA Ride Modes"
                className="flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.04] p-1"
              >
                {RIDE_MODES.map((mode, idx) => {
                  const isActive = idx === modeIndex;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => handleSelectMode(idx)}
                      className={`relative rounded-full px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors duration-300 ${isActive ? 'text-black' : 'text-white/70 hover:text-white'
                        }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId={prefersReducedMotion ? undefined : 'about-compact-pill'}
                          transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                          className="absolute inset-0 z-0 rounded-full bg-white"
                        />
                      )}
                      <span className="relative z-10">{mode.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Small Reserve Pill */}
              <a
                href="/contact"
                onClick={(e) => navigateToSection('contact', e)}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-black transition-all hover:bg-neutral-200 hover:shadow-glow-soft"
              >
                <span>Reserve</span>
                <ArrowUpRight size={13} strokeWidth={2.4} />
              </a>
            </div>
          </div>
        </div>

        {/* Mobile Compact Glass Bar */}
        <div className="mx-auto mt-4 max-w-xl space-y-3 px-4 md:hidden">
          <div
            role="tablist"
            aria-label="OLA Ride Modes Mobile"
            className="grid grid-cols-4 gap-1 rounded-full border border-white/15 bg-white/[0.04] p-1 backdrop-blur-xl"
          >
            {RIDE_MODES.map((mode, idx) => {
              const isActive = idx === modeIndex;
              return (
                <button
                  key={mode.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelectMode(idx)}
                  className={`rounded-full py-2 text-center text-[11px] font-semibold uppercase tracking-[0.1em] transition-colors ${isActive
                    ? 'bg-white text-black'
                    : 'text-white/70'
                    }`}
                >
                  {mode.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/15 bg-white/[0.06] px-3.5 py-2.5 backdrop-blur-xl sm:px-4 sm:py-3">
            <div className="min-w-0">
              <p className="truncate text-[11px] text-white/65">{activeMode.edition}</p>
              <p className="font-display text-lg font-bold tabular-nums text-white">
                {activeMode.price}
              </p>
              <p className="text-[10px] font-medium text-neutral-300">
                {activeMode.rangeLabel} · {activeMode.speedLabel} · {activeMode.sprint}
              </p>
            </div>
            <a
              href="/contact"
              onClick={(e) => navigateToSection('contact', e)}
              className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-black hover:bg-neutral-200"
            >
              <span>Reserve</span>
              <ArrowUpRight size={13} strokeWidth={2.4} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
