import { useEffect, useId, useRef, useState } from 'react';
import { animate, motion, useInView, useReducedMotion } from 'framer-motion';

const EDITORIAL_EASE = [0.16, 1, 0.3, 1];
const START_ANGLE = -220; // degrees (0 = 3 o'clock in standard polar)
const SWEEP_SPAN = 260; // total arc degrees (-220 -> +40)
const TICK_COUNT = 36;

const ACCENT_PALETTES = {
  gold: {
    stops: ['#F6E9CF', '#D9B368', '#A87F41'],
    needle: '#E4C988',
    tail: 'rgba(217, 179, 104, 0.45)',
    pivot: '#D9B368',
    majorTick: 'rgba(217, 179, 104, 0.72)',
    unitText: 'text-gold-300',
    hoverBorder: 'hover:border-gold-400/35',
  },
  emerald: {
    stops: ['#D1FAE5', '#34D399', '#059669'],
    needle: '#6EE7B7',
    tail: 'rgba(52, 211, 153, 0.45)',
    pivot: '#34D399',
    majorTick: 'rgba(52, 211, 153, 0.72)',
    unitText: 'text-emerald-300',
    hoverBorder: 'hover:border-emerald-400/35',
  },
};

function polarToCartesian(cx, cy, radius, angleDeg) {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: cx + radius * Math.cos(rad),
    y: cy + radius * Math.sin(rad),
  };
}

function describeArc(cx, cy, radius, startAngle, endAngle) {
  const start = polarToCartesian(cx, cy, radius, startAngle);
  const end = polarToCartesian(cx, cy, radius, endAngle);
  const largeArc = endAngle - startAngle <= 180 ? '0' : '1';
  return `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${radius} ${radius} 0 ${largeArc} 1 ${end.x.toFixed(2)} ${end.y.toFixed(2)}`;
}

export default function InstrumentDial({
  value,
  unit,
  prefix = '',
  label,
  sublabel,
  ratio = 0.85,
  delay = 0,
  accent = 'gold',
  formatLocale = false,
}) {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.2 });
  const rawId = useId();
  const gradId = `dial-grad-${rawId.replace(/:/g, '')}`;
  const palette = ACCENT_PALETTES[accent] || ACCENT_PALETTES.gold;

  const clampedRatio = Math.max(0.05, Math.min(1, ratio));
  const targetAngle = isInView || prefersReducedMotion
    ? START_ANGLE + SWEEP_SPAN * clampedRatio
    : START_ANGLE;

  const rawStr = String(value);
  const numeric = Number.parseFloat(rawStr.replace(/[^0-9.]/g, ''));
  const suffix = typeof value === 'number' ? '' : rawStr.replace(/[0-9.,]/g, '');
  const decimalMatch = rawStr.match(/\.(\d+)/);
  const decimals = decimalMatch ? decimalMatch[1].length : 0;

  const [displayNum, setDisplayNum] = useState(prefersReducedMotion ? numeric : 0);
  const displayNumRef = useRef(prefersReducedMotion ? numeric : 0);
  const hasEnteredRef = useRef(false);
  const [hasSettled, setHasSettled] = useState(false);

  useEffect(() => {
    if (!isInView && !prefersReducedMotion) return undefined;

    if (prefersReducedMotion || Number.isNaN(numeric)) {
      displayNumRef.current = numeric;
      setDisplayNum(numeric);
      setHasSettled(true);
      return undefined;
    }

    const isInitialSweep = !hasEnteredRef.current;
    hasEnteredRef.current = true;
    const fromVal = isInitialSweep ? 0 : displayNumRef.current;

    if (!isInitialSweep) {
      setHasSettled(true);
    }

    const controls = animate(fromVal, numeric, {
      duration: isInitialSweep ? 1.05 : 0.42,
      delay: isInitialSweep ? delay : 0,
      ease: EDITORIAL_EASE,
      onUpdate: (latest) => {
        displayNumRef.current = latest;
        setDisplayNum(latest);
      },
      onComplete: () => {
        if (isInitialSweep) setHasSettled(true);
      },
    });
    return () => controls.stop();
  }, [value, numeric, delay, isInView, prefersReducedMotion]);

  const roundedStat = Number.isNaN(numeric)
    ? rawStr
    : decimals > 0
      ? displayNum.toFixed(decimals)
      : formatLocale
        ? Math.round(displayNum).toLocaleString('en-IN')
        : String(Math.round(displayNum));

  const formattedStat = Number.isNaN(numeric)
    ? rawStr
    : `${prefix}${roundedStat}${suffix}`;

  const totalChars = formattedStat.length + (unit ? unit.length : 0);
  const valueSizeClass = totalChars >= 6
    ? 'text-[13.5px] sm:text-[17px]'
    : 'text-base sm:text-xl';

  const cx = 72;
  const cy = 72;
  const ringRadius = 56;
  const fullTrackPath = describeArc(cx, cy, ringRadius, START_ANGLE, START_ANGLE + SWEEP_SPAN);
  const activeSweepAngle = START_ANGLE + SWEEP_SPAN * clampedRatio;

  const sweepTransition = prefersReducedMotion
    ? { duration: 0 }
    : {
        duration: hasSettled ? 0.45 : 1.15,
        delay: hasSettled ? 0 : delay,
        ease: EDITORIAL_EASE,
      };

  return (
    <div
      ref={containerRef}
      className={`flex flex-col items-center rounded-2xl border border-white/[0.08] bg-white/[0.02] px-2 py-3 text-center transition-colors duration-300 sm:px-3 sm:py-4 ${palette.hoverBorder}`}
    >
      <div className="relative h-24 w-24 sm:h-28 sm:w-28 md:h-32 md:w-32">
        <svg viewBox="0 0 144 144" className="h-full w-full overflow-visible">
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={palette.stops[0]} />
              <stop offset="55%" stopColor={palette.stops[1]} />
              <stop offset="100%" stopColor={palette.stops[2]} />
            </linearGradient>
          </defs>

          {/* Outer whisper-thin bezel ring */}
          <circle
            cx={cx}
            cy={cy}
            r={64}
            fill="none"
            stroke="rgba(237, 232, 224, 0.08)"
            strokeWidth="0.75"
          />

          {/* Graduated hairline ticks */}
          {Array.from({ length: TICK_COUNT + 1 }).map((_, idx) => {
            const angle = START_ANGLE + (SWEEP_SPAN / TICK_COUNT) * idx;
            const isMajor = idx % 6 === 0;
            const inner = polarToCartesian(cx, cy, isMajor ? 46 : 49.5, angle);
            const outer = polarToCartesian(cx, cy, 53, angle);
            const activeTick = (isInView || prefersReducedMotion) && angle <= activeSweepAngle;
            return (
              <line
                key={idx}
                x1={inner.x}
                y1={inner.y}
                x2={outer.x}
                y2={outer.y}
                stroke={
                  activeTick
                    ? isMajor
                      ? palette.majorTick
                      : 'rgba(237, 232, 224, 0.25)'
                    : 'rgba(237, 232, 224, 0.1)'
                }
                strokeWidth={isMajor ? '1.1' : '0.75'}
                strokeLinecap="round"
              />
            );
          })}

          {/* Track arc */}
          <path
            d={fullTrackPath}
            fill="none"
            stroke="rgba(255, 255, 255, 0.08)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />

          {/* Sweeping active hairline arc synced continuously with clampedRatio */}
          <motion.path
            d={fullTrackPath}
            fill="none"
            stroke={`url(#${gradId})`}
            strokeWidth="2"
            strokeLinecap="round"
            initial={prefersReducedMotion ? { pathLength: clampedRatio } : { pathLength: 0 }}
            animate={{ pathLength: isInView || prefersReducedMotion ? clampedRatio : 0 }}
            transition={sweepTransition}
          />

          {/* Mechanical sweeping needle (drawn pointing along +X / 0deg, rotated from START_ANGLE -> targetAngle) */}
          <motion.g
            style={{ originX: `${cx}px`, originY: `${cy}px` }}
            initial={
              prefersReducedMotion ? { rotate: targetAngle } : { rotate: START_ANGLE }
            }
            animate={{ rotate: targetAngle }}
            transition={sweepTransition}
          >
            {/* Subtle counterweight tail */}
            <line
              x1={cx - 10}
              y1={cy}
              x2={cx}
              y2={cy}
              stroke={palette.tail}
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            {/* Tapered needle pointer */}
            <polygon
              points={`${cx},${cy - 1.3} ${cx + 43},${cy} ${cx},${cy + 1.3}`}
              fill={palette.needle}
            />
          </motion.g>

          {/* Center pivot jewel */}
          <circle cx={cx} cy={cy} r="4.5" fill="#0B0B0C" stroke={palette.pivot} strokeWidth="1.2" />
          <circle cx={cx} cy={cy} r="1.6" fill="#FDFBF7" />
        </svg>

        {/* Bottom-Center Numeric Readout inside dial mouth */}
        <div className="pointer-events-none absolute inset-x-0 bottom-1.5 flex flex-col items-center leading-none">
          <div className="flex items-baseline gap-0.5 whitespace-nowrap">
            <span className={`font-display font-bold tabular-nums tracking-[-0.03em] text-[#FDFBF7] ${valueSizeClass}`}>
              {formattedStat}
            </span>
            {unit && (
              <span className={`text-[10px] font-semibold ${palette.unitText}`}>{unit}</span>
            )}
          </div>
        </div>
      </div>

      <p className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/60">
        {label}
      </p>
      {sublabel && (
        <p className="mt-0.5 text-[10px] tabular-nums text-white/40">{sublabel}</p>
      )}
    </div>
  );
}
