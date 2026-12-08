import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Gauge, Sparkles } from 'lucide-react';
import InstrumentDial from './InstrumentDial';
import { navigateToSection } from '../utils/navigation';

const EDITORIAL_EASE = [0.16, 1, 0.3, 1];

const PETROL_PRICE = 103;
const PETROL_KMPL = 42;
const ICE_FIXED_MONTHLY = 2020;
const ICE_MAINT_MONTHLY = 310;

const EV_FIXED_MONTHLY = 2410;
const EV_KWH_PER_KM = 0.025;
const GRID_PRICE_PER_KWH = 6.5;

const HORIZONS = [
  { years: 1, label: '1 Year' },
  { years: 3, label: '3 Years' },
  { years: 5, label: '5 Years' },
];

const DISTANCE_PRESETS = [20, 32, 60, 90];

function formatINR(num) {
  return `₹${Math.round(num).toLocaleString('en-IN')}`;
}

export default function SavingsCalculatorSection() {
  const prefersReducedMotion = useReducedMotion();
  const [dailyKm, setDailyKm] = useState(32);
  const [years, setYears] = useState(1);

  const calc = useMemo(() => {
    const monthlyKm = dailyKm * 30;
    const iceRunning = Math.round((monthlyKm / PETROL_KMPL) * PETROL_PRICE);
    const iceTotal = ICE_FIXED_MONTHLY + ICE_MAINT_MONTHLY + iceRunning;

    const evRunning = Math.round(monthlyKm * EV_KWH_PER_KM * GRID_PRICE_PER_KWH);
    const evTotal = EV_FIXED_MONTHLY + evRunning;

    const monthlySavings = Math.max(0, iceTotal - evTotal);
    const totalSavings = monthlySavings * 12 * years;
    const petrolLitersSaved = Math.round((monthlyKm * 12 * years) / PETROL_KMPL);
    const co2SavedKg = Math.round(petrolLitersSaved * 2.31);

    const petrolPerKm = PETROL_PRICE / PETROL_KMPL;
    const evPerKm = EV_KWH_PER_KM * GRID_PRICE_PER_KWH;
    const energySavedPct = Math.round(((petrolPerKm - evPerKm) / petrolPerKm) * 100);

    const peakValue = Math.max(iceTotal, evTotal, 4500);
    const chartMax = Math.ceil(peakValue / 1000) * 1000;

    return {
      iceFixed: ICE_FIXED_MONTHLY,
      iceMaint: ICE_MAINT_MONTHLY,
      iceRunning,
      iceTotal,
      evFixed: EV_FIXED_MONTHLY,
      evRunning,
      evTotal,
      monthlySavings,
      totalSavings,
      petrolLitersSaved,
      co2SavedKg,
      petrolPerKm: petrolPerKm.toFixed(2),
      evPerKm: evPerKm.toFixed(2),
      evBarRatio: Math.max(5, Math.round((evPerKm / petrolPerKm) * 100)),
      energySavedPct,
      chartMax,
    };
  }, [dailyKm, years]);

  const yTicks = useMemo(() => {
    const steps = 5;
    return Array.from({ length: steps + 1 }, (_, idx) => {
      const val = Math.round((calc.chartMax / steps) * idx);
      return {
        val,
        pct: (idx / steps) * 100,
        label: val === 0 ? '₹ 0' : `₹ ${(val / 1000).toFixed(val % 1000 === 0 ? 0 : 1)}k`,
      };
    });
  }, [calc.chartMax]);

  const pct = (value) => `${Math.max(0, Math.min(100, (value / calc.chartMax) * 100))}%`;
  const sliderPct = ((dailyKm - 15) / (100 - 15)) * 100;

  return (
    <section
      id="savings"
      className="relative overflow-hidden bg-[#060606] py-24 md:py-32"
    >
      {/* Dynamic Atmospheric Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(48% 50% at 72% 52%, rgba(16, 185, 129, 0.11), transparent 74%), radial-gradient(45% 45% at 22% 45%, rgba(201, 160, 92, 0.1), transparent 72%)',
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
              EV vs Petrol Ownership
            </span>
            <span
              aria-hidden="true"
              className="h-[1px] w-8 bg-gradient-to-l from-transparent to-gold-400/80"
            />
          </div>

          <h2 className="mt-4 font-display text-[clamp(2.3rem,4.8vw,4rem)] font-semibold leading-[1.03] tracking-[-0.035em] text-[#FDFBF7]">
            Buying an EV is{' '}
            <span className="gradient-text">money in the bank.</span>
          </h2>

          <p className="mx-auto mt-3.5 max-w-xl text-[15px] leading-relaxed text-white/55 sm:text-base">
            Slide your daily commute to compare real monthly running power and cumulative
            money saved over petrol.
          </p>
        </motion.div>

        {/* Main Interactive Calculator Stage */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* LEFT COLUMN: Horizon Selector, Hero Money Counter & Energy Efficiency Bar */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
            className="card flex flex-col justify-between p-4 sm:p-6 lg:col-span-5 lg:p-8"
          >
            <div>
              {/* Horizon Toggle (1Y / 3Y / 5Y) */}
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-300">
                  <Sparkles size={12} />
                  Savings Horizon
                </span>

                <div
                  role="tablist"
                  aria-label="Ownership duration"
                  className="inline-flex rounded-full border border-white/10 bg-white/[0.03] p-1"
                >
                  {HORIZONS.map((item) => {
                    const isActive = item.years === years;
                    return (
                      <button
                        key={item.years}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setYears(item.years)}
                        className={`relative rounded-full px-3 py-1 text-[11px] font-semibold transition-colors ${
                          isActive ? 'text-[#12100B]' : 'text-white/60 hover:text-white'
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId={prefersReducedMotion ? undefined : 'savings-horizon-pill'}
                            transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                            className="absolute inset-0 z-0 rounded-full bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500"
                          />
                        )}
                        <span className="relative z-10">{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Hero Cumulative Savings Display */}
              <div className="mt-7 rounded-2xl border border-emerald-400/25 bg-gradient-to-br from-emerald-500/[0.14] via-emerald-500/[0.04] to-transparent p-6">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-300">
                    Total Saved ({years} {years === 1 ? 'Year' : 'Years'})
                  </p>
                  <span className="rounded-full border border-emerald-400/35 bg-emerald-400/15 px-2.5 py-0.5 text-[11px] font-semibold tabular-nums text-emerald-300">
                    +{formatINR(calc.monthlySavings)}/mo
                  </span>
                </div>

                <p className="mt-3 font-display text-[clamp(2.4rem,4.5vw,3.4rem)] font-bold leading-none tabular-nums tracking-[-0.04em] text-[#FDFBF7]">
                  {formatINR(calc.totalSavings)}
                </p>

                <p className="mt-2.5 text-[13px] text-white/60">
                  vs riding a standard 42 km/L petrol scooter at {dailyKm} km/day
                </p>
              </div>

              {/* Visual Cost-Per-KM Energy Bar Comparison */}
              <div className="mt-6 space-y-4 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/45">
                  Running Energy Cost per Kilometer
                </p>

                <div>
                  <div className="mb-1.5 flex justify-between text-[12px]">
                    <span className="text-white/65">Petrol Scooter</span>
                    <span className="font-display font-semibold tabular-nums text-[#E88D72]">
                      ₹{calc.petrolPerKm} / km
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-white/10">
                    <div className="h-full w-full rounded-full bg-gradient-to-r from-[#C85A5A] to-[#E88D72]" />
                  </div>
                </div>

                <div>
                  <div className="mb-1.5 flex justify-between text-[12px]">
                    <span className="font-medium text-[#FDFBF7]">OLA Electric</span>
                    <span className="font-display font-semibold tabular-nums text-emerald-300">
                      ₹{calc.evPerKm} / km
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-emerald-300 shadow-glow-soft transition-all duration-500"
                      style={{ width: `${calc.evBarRatio}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
              <span className="text-[11px] uppercase tracking-[0.15em] text-white/40">
                Home Charging · ₹6.50 / kWh
              </span>
              <a
                href="/contact"
                onClick={(e) => navigateToSection('contact', e)}
                className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.16em] text-gold-300 transition-colors hover:text-gold-200"
              >
                <span>Talk to Experts</span>
                <ArrowUpRight size={14} strokeWidth={2.2} />
              </a>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Interactive Distance Controls & Cohesive Stacked Bar Chart */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, delay: 0.08, ease: EDITORIAL_EASE }}
            className="card flex flex-col justify-between p-4 sm:p-6 lg:col-span-7 lg:p-8"
          >
            {/* Slider + Preset Pills */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <label
                    htmlFor="daily-distance-slider"
                    className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-300"
                  >
                    Daily Commute Distance
                  </label>
                  <p className="mt-1 font-display text-3xl font-bold tabular-nums text-[#FDFBF7]">
                    {dailyKm} <span className="text-base font-medium text-white/50">km / day</span>
                    <span className="ml-3 text-sm font-normal text-white/40">
                      ({(dailyKm * 30).toLocaleString('en-IN')} km/mo)
                    </span>
                  </p>
                </div>

                {/* Quick Distance Presets */}
                <div className="flex flex-wrap items-center gap-1.5">
                  {DISTANCE_PRESETS.map((km) => (
                    <button
                      key={km}
                      type="button"
                      onClick={() => setDailyKm(km)}
                      className={`rounded-full border px-3 py-1.5 text-[11px] font-semibold tabular-nums transition-all ${
                        dailyKm === km
                          ? 'border-gold-400 bg-gold-400 text-[#12100B]'
                          : 'border-white/12 bg-white/[0.03] text-white/60 hover:border-white/25 hover:text-white'
                      }`}
                    >
                      {km} km
                    </button>
                  ))}
                </div>
              </div>

              <div className="relative mt-5">
                <input
                  id="daily-distance-slider"
                  type="range"
                  min={15}
                  max={100}
                  step={1}
                  value={dailyKm}
                  onChange={(e) => setDailyKm(Number(e.target.value))}
                  className="savings-slider w-full cursor-pointer"
                  style={{
                    background: `linear-gradient(to right, #D9B368 0%, #C9A05C ${sliderPct}%, rgba(255,255,255,0.12) ${sliderPct}%, rgba(255,255,255,0.12) 100%)`,
                  }}
                />
              </div>

              <div className="mt-2 flex justify-between text-[11px] font-medium text-white/45">
                <span>15 Km</span>
                <span>100 Km</span>
              </div>
            </div>

            {/* Cohesive Luxury Stacked Ownership Chart */}
            <div className="mt-6">
              <div className="relative flex">
                {/* Rotated Y-Axis Title */}
                <div className="hidden items-center pr-2 sm:flex">
                  <span className="-rotate-90 whitespace-nowrap text-[10px] tracking-[0.14em] text-white/35">
                    Monthly ownership breakdown
                  </span>
                </div>

                <div className="relative flex-1 pt-8">
                  <div className="relative h-56 w-full sm:h-64">
                    {/* Horizontal Grid Lines + Y-Axis Values */}
                    <div className="pointer-events-none absolute inset-0">
                      {yTicks.map((tick) => (
                        <div
                          key={tick.val}
                          style={{ bottom: `${tick.pct}%` }}
                          className="absolute inset-x-0 flex translate-y-1/2 items-center gap-3"
                        >
                          <span className="w-10 text-right text-[10px] tabular-nums text-white/40">
                            {tick.label}
                          </span>
                          <span className="flex-1 border-b border-dashed border-white/[0.08]" />
                        </div>
                      ))}
                    </div>

                    {/* Two Stacked Columns */}
                    <div className="relative z-10 flex h-full items-end justify-around pl-9 pr-1 sm:pl-12 sm:pr-4">
                      {/* Bar 1: Petrol Scooter */}
                      <div className="group relative flex h-full w-16 flex-col justify-end sm:w-24 md:w-32">
                        <div
                          style={{ bottom: `calc(${pct(calc.iceTotal)} + 8px)` }}
                          className="pointer-events-none absolute inset-x-0 text-center text-[11px] font-semibold tabular-nums text-white/80 transition-all duration-300"
                        >
                          {formatINR(calc.iceTotal)}/mo
                        </div>

                        <div
                          className="w-full rounded-t-lg bg-gradient-to-t from-[#B84A4A] to-[#E07A5F] transition-all duration-300 ease-editorial"
                          style={{ height: pct(calc.iceRunning) }}
                          title={`Petrol Running Cost: ${formatINR(calc.iceRunning)}`}
                        />
                        <div
                          className="w-full bg-gold-500/80 transition-all duration-300 ease-editorial"
                          style={{ height: pct(calc.iceMaint) }}
                          title={`Service & Maintenance: ${formatINR(calc.iceMaint)}`}
                        />
                        <div
                          className="w-full border-t border-white/10 bg-[#1B1E24] transition-all duration-300 ease-editorial"
                          style={{ height: pct(calc.iceFixed) }}
                          title={`Fixed Ownership Cost: ${formatINR(calc.iceFixed)}`}
                        />
                      </div>

                      {/* Bar 2: OLA Electric + Glowing Savings Block */}
                      <div className="group relative flex h-full w-16 flex-col justify-end sm:w-24 md:w-32">
                        <div
                          style={{ bottom: `calc(${pct(calc.evTotal + calc.monthlySavings)} + 8px)` }}
                          className="pointer-events-none absolute inset-x-0 text-center transition-all duration-300"
                        >
                          <span className="inline-block whitespace-nowrap rounded-full border border-emerald-400/40 bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold tabular-nums text-emerald-300 sm:px-2.5 sm:text-[10.5px]">
                            Save {formatINR(calc.monthlySavings)}
                          </span>
                        </div>

                        <div
                          className="w-full rounded-t-lg bg-gradient-to-t from-emerald-600 via-emerald-500 to-emerald-300 shadow-[0_0_28px_-6px_rgba(16,185,129,0.5)] transition-all duration-300 ease-editorial"
                          style={{ height: pct(calc.monthlySavings) }}
                          title={`Monthly Money Saved: ${formatINR(calc.monthlySavings)}`}
                        />
                        <div
                          className="w-full bg-gold-300 transition-all duration-300 ease-editorial"
                          style={{ height: pct(calc.evRunning) }}
                          title={`Electricity Cost: ${formatINR(calc.evRunning)}`}
                        />
                        <div
                          className="w-full border-t border-white/10 bg-[#1B1E24] transition-all duration-300 ease-editorial"
                          style={{ height: pct(calc.evFixed) }}
                          title={`Fixed Ownership Cost: ${formatINR(calc.evFixed)}`}
                        />
                      </div>
                    </div>
                  </div>

                  {/* X-Axis Labels */}
                  <div className="mt-3.5 flex justify-around pl-9 pr-1 text-center sm:pl-12 sm:pr-4">
                    <div className="w-24 sm:w-32">
                      <p className="text-[12.5px] font-medium text-white/75 sm:text-[13px]">Petrol Scooter</p>
                      <p className="text-[10px] tabular-nums text-white/40">
                        Fuel {formatINR(calc.iceRunning)}/mo
                      </p>
                    </div>
                    <div className="w-24 sm:w-32">
                      <p className="text-[12.5px] font-semibold text-[#FDFBF7] sm:text-[13px]">OLA Electric</p>
                      <p className="text-[10px] tabular-nums text-emerald-300">
                        Power {formatINR(calc.evRunning)}/mo
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Cohesive Color Legend */}
              <div className="mt-7 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 border-t border-white/10 pt-5 text-[11px] text-white/65 sm:gap-x-6 sm:text-[11.5px]">
                <span className="inline-flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full border border-white/25 bg-[#1B1E24]" />
                  Fixed cost
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-gold-500/80" />
                  Maintenance
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#E07A5F]" />
                  Petrol cost
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-gold-300" />
                  EV power
                </span>
                <span className="inline-flex items-center gap-2 font-medium text-emerald-300">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  Money saved
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Mechanical Hairline Instrument Dial Telemetry Strip */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, delay: 0.14, ease: EDITORIAL_EASE }}
          className="card mt-6 p-4 sm:p-6 lg:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
            <span className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-300">
              <Gauge size={13} />
              Live Commute Instrument Cluster
            </span>
            <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] tabular-nums text-white/55">
              {dailyKm} km/day · {years} {years === 1 ? 'Year' : 'Years'} Horizon
            </span>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-4">
            <InstrumentDial
              prefix="₹"
              value={calc.evRunning}
              unit="/mo"
              formatLocale
              label="EV Running Power"
              sublabel={`vs ₹${calc.iceRunning.toLocaleString('en-IN')}/mo petrol`}
              ratio={Math.min(0.96, Math.max(0.14, calc.evRunning / 505))}
              delay={0}
            />
            <InstrumentDial
              value={calc.energySavedPct}
              unit="%"
              label="Power Cost Drop"
              sublabel={`₹${calc.evPerKm}/km vs ₹${calc.petrolPerKm}/km`}
              ratio={calc.energySavedPct / 100}
              delay={0.08}
            />
            <InstrumentDial
              value={calc.petrolLitersSaved}
              unit="L"
              formatLocale
              label="Petrol Avoided"
              sublabel={`${years * 12}-month cumulative`}
              ratio={Math.min(0.98, Math.max(0.08, calc.petrolLitersSaved / 4350))}
              delay={0.16}
            />
            <InstrumentDial
              value={calc.co2SavedKg}
              unit="kg"
              formatLocale
              accent="emerald"
              label="CO₂ Avoided"
              sublabel="Tailpipe emissions saved"
              ratio={Math.min(0.98, Math.max(0.08, calc.co2SavedKg / 10050))}
              delay={0.24}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
