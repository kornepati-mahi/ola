import { ArrowUpRight, Instagram, Youtube, Twitter, Linkedin } from 'lucide-react';
import { NAV_LINKS, STUDIO_CONTACT } from '../data/scooterData';
import TechText from './TechText';
import { navigateToSection } from '../utils/navigation';

const SOCIALS = [
  { label: 'Instagram', href: 'https://www.instagram.com/olaelectric/', icon: Instagram },
  { label: 'YouTube', href: 'https://www.youtube.com/@OlaElectric', icon: Youtube },
  { label: 'X', href: 'https://x.com/olaelectric', icon: Twitter },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/olaelectric', icon: Linkedin },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/[0.08] bg-black pt-20">
      <div className="ambient-glow pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 md:px-12">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-white font-display text-sm font-bold text-black shadow-glow-soft">
                O
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-display text-xl font-semibold tracking-[0.12em] text-white">
                  OLA
                </span>
                <span className="mt-1 text-[9px] uppercase tracking-[0.3em] text-neutral-400">
                  Electric Studio
                </span>
              </span>
            </div>
            <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-white/50">
              Flagship showcase for the OLA electric platform — a quiet, considered way to
              experience silent urban mobility in person.
            </p>
            <div className="mt-7 flex items-center gap-3">
              {SOCIALS.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-white/[0.04] text-white/65 transition-all duration-500 hover:-translate-y-0.5 hover:border-white/70 hover:bg-white hover:text-black"
                >
                  <Icon size={16} strokeWidth={1.6} />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/40">
              Explore
            </h4>
            <nav aria-label="Footer navigation" className="mt-5 flex flex-col gap-3">
              {NAV_LINKS.map((link, idx) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => navigateToSection(link.id, e)}
                  className="group inline-flex w-fit items-center gap-2 text-[15px] text-white/65 transition-colors hover:text-white"
                >
                  <span className="text-[10px] tabular-nums text-white/25">
                    0{idx + 1}
                  </span>
                  {link.label}
                  <ArrowUpRight
                    size={13}
                    className="-translate-x-1 opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100"
                  />
                </a>
              ))}
            </nav>
          </div>

          {/* Studio */}
          <div className="md:col-span-4">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/40">
              Flagship Studio
            </h4>
            <div className="mt-5 space-y-3 text-[15px] text-white/65">
              <p className="font-medium text-white">{STUDIO_CONTACT.city}</p>
              <p className="text-white/50">{STUDIO_CONTACT.address}</p>
              <p className="text-white/50">{STUDIO_CONTACT.hours}</p>
              <a
                href={`mailto:${STUDIO_CONTACT.email}`}
                className="link-underline mt-2 inline-flex max-w-full break-all lg:break-normal"
              >
                {STUDIO_CONTACT.email}
              </a>
            </div>
          </div>
        </div>

        {/* Interactive TechText Wordmark Band (matches 11rem / 187px Google Sans bold watermark scale) */}
        <div className="mt-14 border-t border-white/[0.07] pt-5 sm:mt-16 sm:pt-6">
          <div className="h-[100px] w-full sm:h-[180px] md:h-[235px]">
            <TechText
              text="OLA ELECTRIC"
              fontFamily='"Google Sans", system-ui, sans-serif'
              fontWeight={700}
              fontSize={187}
              letterSpacing={-0.05}
              align="center"
              color="rgba(255, 255, 255, 0.22)"
              accentColor="#FFFFFF"
              reveal="letter"
              dashLength={4}
              dashGap={2}
              strokeWidth={1.5}
              specks={15}
              intro="none"
              introDuration={2}
              clickKick
              guides={false}
            />
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-4 border-t border-white/[0.07] py-7 sm:flex-row">
          <p className="text-[12px] tracking-[0.08em] text-white/35">
            © {new Date().getFullYear()} OLA Electric Studio · Flagship Showcase
          </p>
          <div className="flex items-center gap-6">
            <span className="text-[12px] tracking-[0.08em] text-white/35">
              Privacy · Terms
            </span>
            <a
              href="/"
              onClick={(e) => navigateToSection('home', e)}
              className="text-[12px] font-medium text-white/80 hover:text-white"
            >
              Back to top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
