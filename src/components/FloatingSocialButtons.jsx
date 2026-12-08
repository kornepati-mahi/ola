import { Instagram } from 'lucide-react';
import { STUDIO_CONTACT } from '../data/scooterData';
import { navigateToSection } from '../utils/navigation';

const INSTAGRAM_URL = 'https://www.instagram.com/olaelectric/';
const WHATSAPP_DIGITS = STUDIO_CONTACT.phone.replace(/\D/g, '');
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_DIGITS}?text=${encodeURIComponent(
  'Hi OLA Electric Studio, I would like to know more about the flagship scooter and book a test ride.'
)}`;

function WhatsAppIcon({ className = 'h-5 w-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.01c-.24.68-1.41 1.3-1.95 1.38-.52.08-1.18.11-1.91-.12-.44-.14-1.01-.33-1.74-.64-3.07-1.32-5.07-4.42-5.22-4.63-.15-.21-1.24-1.65-1.24-3.15s.78-2.23 1.06-2.54c.28-.31.61-.39.81-.39h.58c.19 0 .44-.07.69.53.26.62.88 2.14.96 2.3.08.16.13.34.03.55-.1.21-.15.34-.31.52-.15.18-.32.4-.46.54-.15.15-.31.32-.13.63.18.31.8 1.32 1.71 2.13 1.18 1.05 2.17 1.38 2.48 1.53.31.15.49.13.67-.08.18-.21.77-.9.98-1.21.21-.31.41-.26.69-.15.28.11 1.79.84 2.1 1 .31.15.51.23.59.36.07.13.07.75-.17 1.43z" />
    </svg>
  );
}

function PrimeScooterLogo({ className = 'h-6 w-6' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Wheels */}
      <circle cx="5.8" cy="17.6" r="2.5" stroke="url(#scooterGoldGrad)" strokeWidth="1.6" />
      <circle cx="18.2" cy="17.6" r="2.5" stroke="url(#scooterGoldGrad)" strokeWidth="1.6" />
      <circle cx="5.8" cy="17.6" r="0.7" fill="#F6E9CF" />
      <circle cx="18.2" cy="17.6" r="0.7" fill="#F6E9CF" />

      {/* Monocoque rear body crest & saddle line */}
      <path
        d="M3.4 14.3C4.4 11.8 7.5 11.1 10.7 11.7C11.9 11.9 12.2 13.7 12.7 15.1C13.1 16.1 14.3 16.4 15.7 15.9"
        stroke="url(#scooterGoldGrad)"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Saddle & floorboard chassis */}
      <path
        d="M6.4 11.2H10.5M8.8 16.3H14.5L16.3 12.7"
        stroke="#F6E9CF"
        strokeWidth="1.45"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Aerodynamic front fairing, fork & handlebar stem */}
      <path
        d="M18.2 17.6L16.4 10.6C16.1 9.3 15.8 7.5 15.2 5.9L17.4 5.2"
        stroke="url(#scooterGoldGrad)"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Twin-beam LED headlight highlight */}
      <path
        d="M16.8 8.3L18.5 7.4"
        stroke="#FDFBF7"
        strokeWidth="1.7"
        strokeLinecap="round"
      />

      <defs>
        <linearGradient id="scooterGoldGrad" x1="3" y1="5" x2="21" y2="20" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F6E9CF" />
          <stop offset="55%" stopColor="#D9B368" />
          <stop offset="100%" stopColor="#A87F41" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function FloatingSocialButtons() {
  return (
    <div
      aria-label="Quick flagship studio actions"
      className="fixed bottom-3 right-3 z-40 flex flex-col items-end gap-2 sm:bottom-6 sm:right-6 sm:gap-2.5"
    >
      {/* Top: Instagram */}
      <a
        href={INSTAGRAM_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Follow OLA Electric on Instagram"
        className="group relative grid h-10 w-10 place-items-center rounded-full border border-white/25 bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white shadow-[0_12px_28px_-6px_rgba(221,42,123,0.7)] transition-all duration-300 ease-editorial hover:-translate-y-0.5 hover:scale-105 hover:brightness-110 sm:h-11 sm:w-11"
      >
        <Instagram size={18} strokeWidth={2.1} className="sm:h-[19px] sm:w-[19px]" />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-14 hidden whitespace-nowrap rounded-full border border-white/15 bg-[#0B0B0C]/95 px-3 py-1.5 text-[11px] font-semibold tracking-[0.04em] text-[#FDFBF7] opacity-0 shadow-card backdrop-blur-md transition-all duration-300 group-hover:opacity-100 md:block"
        >
          Instagram
        </span>
      </a>

      {/* Middle: Prime Electric Scooter Logo Medallion */}
      <a
        href="/contact"
        onClick={(e) => navigateToSection('contact', e)}
        aria-label="Reserve an OLA Electric flagship test ride"
        className="group relative grid h-11 w-11 place-items-center rounded-full border border-gold-400/70 bg-gradient-to-b from-[#1A1610] to-[#08080A] text-gold-300 shadow-[0_0_24px_-4px_rgba(217,179,104,0.55)] ring-1 ring-gold-300/25 ring-offset-2 ring-offset-[#060606]/80 backdrop-blur-xl transition-all duration-300 ease-editorial hover:-translate-y-0.5 hover:scale-105 hover:border-gold-300 hover:shadow-[0_0_32px_-2px_rgba(217,179,104,0.8)] sm:h-[50px] sm:w-[50px]"
      >
        <PrimeScooterLogo className="h-[22px] w-[22px] transition-transform duration-300 group-hover:scale-105 sm:h-6 sm:w-6" />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-14 hidden whitespace-nowrap rounded-full border border-gold-400/35 bg-[#0B0B0C]/95 px-3 py-1.5 text-[11px] font-semibold tracking-[0.04em] text-gold-200 opacity-0 shadow-card backdrop-blur-md transition-all duration-300 group-hover:opacity-100 md:block"
        >
          Book Test Ride
        </span>
      </a>

      {/* Bottom: WhatsApp */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with OLA Electric on WhatsApp"
        className="group relative grid h-10 w-10 place-items-center rounded-full border border-white/25 bg-[#25D366] text-white shadow-[0_12px_28px_-6px_rgba(37,211,102,0.7)] transition-all duration-300 ease-editorial hover:-translate-y-0.5 hover:scale-105 hover:brightness-110 sm:h-11 sm:w-11"
      >
        <WhatsAppIcon className="h-[19px] w-[19px] sm:h-5 sm:w-5" />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-14 hidden whitespace-nowrap rounded-full border border-white/15 bg-[#0B0B0C]/95 px-3 py-1.5 text-[11px] font-semibold tracking-[0.04em] text-[#FDFBF7] opacity-0 shadow-card backdrop-blur-md transition-all duration-300 group-hover:opacity-100 md:block"
        >
          WhatsApp
        </span>
      </a>
    </div>
  );
}
