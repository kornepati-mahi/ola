import { useCallback, useEffect, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { HERO_CHAPTERS, TOTAL_FRAMES } from '../data/scooterData';
import { useFrameSequence } from '../hooks/useFrameSequence';

function ChapterOverlay({ chapter, scrollYProgress }) {
  const [start, end] = chapter.range;
  const isFirst = start === 0;
  const isLast = end === 1;

  const fadeInEnd = isFirst ? 0.02 : Math.min(end, start + 0.05);
  const fadeOutStart = isLast ? 0.99 : Math.max(fadeInEnd, end - 0.05);

  const inputRange = isFirst
    ? [0, fadeOutStart, end]
    : isLast
      ? [start, fadeInEnd, 1]
      : [start, fadeInEnd, fadeOutStart, end];

  const opacityOutput = isFirst
    ? [1, 1, 0]
    : isLast
      ? [0, 1, 1]
      : [0, 1, 1, 0];

  const yOutput = isFirst
    ? [0, 0, -10]
    : isLast
      ? [12, 0, 0]
      : [12, 0, 0, -10];

  const opacity = useTransform(scrollYProgress, inputRange, opacityOutput);
  const y = useTransform(scrollYProgress, inputRange, yOutput);

  const isCentered = chapter.alignment === 'center' || chapter.alignment === 'bottom';
  const isRight = chapter.alignment === 'right';

  return (
    <motion.div
      style={{ opacity, y }}
      className="pointer-events-none absolute inset-x-0 bottom-7 z-20 px-4 sm:px-6 md:bottom-14 md:px-12"
    >
      <div
        className={`mx-auto flex max-w-7xl flex-col ${isCentered
          ? 'items-center text-center'
          : isRight
            ? 'items-center text-center md:items-end md:text-right'
            : 'items-center text-center md:items-start md:text-left'
          }`}
      >
        <span className="eyebrow">{chapter.eyebrow}</span>

        <h1 className="mt-4 font-display text-[clamp(1.9rem,5vw,4rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-[#FDFBF7] drop-shadow-[0_10px_30px_rgba(0,0,0,0.65)]">
          {chapter.headline}
        </h1>

        {chapter.subheadline && (
          <p className="mt-3 font-display text-[clamp(1rem,2vw,1.4rem)] font-normal text-gold-200/90">
            {chapter.subheadline}
          </p>
        )}

        <p className="mt-3 max-w-[210px] min-[375px]:max-w-[245px] text-[13.5px] leading-relaxed text-white/65 sm:mt-4 sm:max-w-xl sm:text-base">
          {chapter.body}
        </p>
      </div>
    </motion.div>
  );
}

export default function HeroCanvas({ sectionRef }) {
  const prefersReducedMotion = useReducedMotion();
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const { firstFrameReady, loadedCount, progress, isFullyLoaded, getClosestFrame } =
    useFrameSequence();

  const targetProgressRef = useRef(0);
  const currentProgressRef = useRef(0);
  const lastDrawnFrameRef = useRef(-1);

  useEffect(() => {
    lastDrawnFrameRef.current = -1;
  }, [loadedCount]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (latest) => {
      targetProgressRef.current = Math.max(0, Math.min(1, latest));
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  const drawFrameToCanvas = useCallback(
    (frameIndex) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const frame = getClosestFrame(frameIndex);
      if (!frame) return;

      const ctx = canvas.getContext('2d', { alpha: false });
      if (!ctx) return;

      const width = canvas.width;
      const height = canvas.height;
      const imgW = frame.width || 1920;
      const imgH = frame.height || 1080;

      ctx.fillStyle = '#060606';
      ctx.fillRect(0, 0, width, height);

      const canvasAspect = width / height;

      let drawW;
      let drawH;
      let offsetX;
      let offsetY;

      if (canvasAspect >= 1.05) {
        // Full-size cover scaling across the entire stage below the header + 20px gap
        // Biased slightly toward the top so handlebars and mirrors remain unobstructed
        const scale = Math.max(width / imgW, height / imgH);
        drawW = imgW * scale;
        drawH = imgH * scale;
        offsetX = (width - drawW) / 2;
        offsetY = (height - drawH) * 0.12;
      } else {
        // Mobile / Portrait: anchor flush below the fixed header (zero top gap) and feather into typography
        const scale = Math.max(width / imgW, (height * 0.76) / imgH);
        drawW = imgW * scale;
        drawH = imgH * scale;
        offsetX = (width - drawW) / 2;
        offsetY = 0;
      }

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'medium';
      ctx.drawImage(frame, offsetX, offsetY, drawW, drawH);

      if (canvasAspect < 1.05) {
        const bottomStart = offsetY + drawH * 0.7;
        const bottomFeather = ctx.createLinearGradient(0, bottomStart, 0, offsetY + drawH + 4);
        bottomFeather.addColorStop(0, 'rgba(6, 6, 6, 0)');
        bottomFeather.addColorStop(1, 'rgba(6, 6, 6, 1)');
        ctx.fillStyle = bottomFeather;
        ctx.fillRect(0, bottomStart, width, drawH * 0.3 + 8);
      }
    },
    [getClosestFrame]
  );

  useEffect(() => {
    if (prefersReducedMotion) return;

    const resizeCanvas = () => {
      const canvas = canvasRef.current;
      const stage = stageRef.current;
      if (!canvas || !stage) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.min(1920, Math.max(1, Math.floor(stage.clientWidth * dpr)));
      canvas.height = Math.min(1080, Math.max(1, Math.floor(stage.clientHeight * dpr)));
      lastDrawnFrameRef.current = -1;
      const frameIdx = Math.round(currentProgressRef.current * (TOTAL_FRAMES - 1));
      drawFrameToCanvas(frameIdx);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    return () => window.removeEventListener('resize', resizeCanvas);
  }, [drawFrameToCanvas, prefersReducedMotion]);

  useEffect(() => {
    if (prefersReducedMotion) return;
    let rafId;

    const tick = () => {
      const target = targetProgressRef.current;
      const current = currentProgressRef.current;
      const diff = target - current;

      if (Math.abs(diff) > 0.0002) {
        currentProgressRef.current = current + diff * 0.16;
      } else {
        currentProgressRef.current = target;
      }

      const frameIdx = Math.round(currentProgressRef.current * (TOTAL_FRAMES - 1));
      if (frameIdx !== lastDrawnFrameRef.current) {
        drawFrameToCanvas(frameIdx);
        lastDrawnFrameRef.current = frameIdx;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [drawFrameToCanvas, isFullyLoaded, prefersReducedMotion]);

  if (prefersReducedMotion) {
    return (
      <section
        id="home"
        ref={sectionRef}
        className="relative flex min-h-screen w-full flex-col bg-[#060606] pt-[72px]"
      >
        <div className="relative flex flex-1 w-full items-end justify-center overflow-hidden pb-16">
          <img
            src="/frames/frame-0192.jpg"
            alt="OLA Electric Flagship Scooter in Deep Ocean Blue"
            className="absolute inset-0 h-full w-full object-cover object-[50%_15%]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060606] via-[#060606]/35 to-[#060606]/50" />
          <div className="relative z-10 max-w-2xl px-6 text-center">
            <span className="eyebrow justify-center">OLA Electric · Studio Edition</span>
            <h1 className="mt-4 font-display text-5xl font-semibold tracking-[-0.035em] text-[#FDFBF7] sm:text-6xl">
              OLA Electric.
            </h1>
            <p className="mt-3 font-display text-xl text-gold-200/90">
              Silence, sculpted in motion.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative h-[380vh] w-full bg-[#060606]"
    >
      {/* Keep sticky hero stage aligned flush below fixed 72px header with zero gap */}
      <div className="sticky top-0 h-[100dvh] min-h-[540px] w-full overflow-hidden bg-[#060606] pt-[72px] sm:h-screen">
        <div ref={stageRef} className="relative h-full w-full overflow-hidden bg-[#060606]">
          {/* Initial progressive loader veil */}
          <div
            className={`pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-center gap-5 bg-[#060606] transition-opacity duration-700 ${firstFrameReady ? 'opacity-0' : 'opacity-100'
              }`}
          >
            <span className="font-display text-3xl font-bold tracking-[0.18em] text-[#FDFBF7]">
              OLA
            </span>
            <div className="h-[3px] w-48 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-gold-300 to-gold-500 transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-white/45">
              Preparing studio frames · {progress}%
            </span>
          </div>

          {/* Full-Size Edge-to-Edge Canvas below Header + 20px Offset */}
          <canvas
            ref={canvasRef}
            className="block h-full w-full contrast-[1.06] saturate-[1.05]"
            aria-label="Scroll-controlled 360 degree showcase of the OLA electric scooter"
          />

          {/* Lower Readability Scrim */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-60 bg-gradient-to-t from-[#060606] via-[#060606]/80 to-transparent" />

          {/* Subtle background buffer progress indicator */}
          {!isFullyLoaded && firstFrameReady && (
            <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-30 h-[1px] bg-[#EDE8E0]/10">
              <div
                className="h-full bg-[#C9A05C]/70 transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          )}

          {/* Narrative Overlays */}
          {HERO_CHAPTERS.map((chapter) => (
            <ChapterOverlay
              key={chapter.id}
              chapter={chapter}
              scrollYProgress={scrollYProgress}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
