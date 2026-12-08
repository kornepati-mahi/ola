import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  MapPin,
  Mail,
  Clock,
  ArrowUpRight,
  CheckCircle2,
  RotateCcw,
} from 'lucide-react';
import { STUDIO_CONTACT } from '../data/scooterData';

const EDITORIAL_EASE = [0.16, 1, 0.3, 1];

const CONTACT_METHODS = [
  {
    icon: MapPin,
    label: 'Flagship Studio',
    primary: STUDIO_CONTACT.city,
    secondary: STUDIO_CONTACT.address,
  },
  {
    icon: Mail,
    label: 'Direct Concierge',
    primary: STUDIO_CONTACT.email,
    secondary: STUDIO_CONTACT.phone,
  },
  {
    icon: Clock,
    label: 'Viewing Hours',
    primary: STUDIO_CONTACT.hours,
    secondary: 'Walk-ins welcome · Booking preferred',
  },
];

export default function ContactSection({ selectedEdition }) {
  const prefersReducedMotion = useReducedMotion();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    edition: selectedEdition || '',
    city: '',
    notes: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (selectedEdition) {
      setFormData((prev) => ({ ...prev, edition: selectedEdition }));
    }
  }, [selectedEdition]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!formData.name.trim() || !formData.email.trim()) {
      setError('Please enter your name and email address to reserve a studio session.');
      return;
    }
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-white/[0.07] bg-gradient-to-b from-[#0B0B0C] to-[#060606] py-20 md:py-36"
    >
      <div className="ambient-glow pointer-events-none absolute inset-0" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 md:px-12">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          {/* Left Column: Studio Concierge Details */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
            className="lg:col-span-5"
          >
            <span className="eyebrow">04 / Contact & private reservation</span>
            <h2 className="section-title mt-6">Arrange your private ride.</h2>
            <p className="mt-6 max-w-md text-[16px] leading-relaxed text-white/60">
              Experience the OLA Electric flagship in person. Request a one-on-one studio
              walkthrough, finish consultation, or city test ride at your preferred time.
            </p>

            <div className="mt-10 flex flex-col gap-3">
              {CONTACT_METHODS.map(({ icon: Icon, label, primary, secondary }) => (
                <div
                  key={label}
                  className="group card flex items-start gap-4 p-5 transition-all duration-500 hover:border-gold-400/40"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-gold-400/30 bg-gold-400/10 text-gold-300 transition-colors duration-500 group-hover:bg-gold-400 group-hover:text-[#12100B]">
                    <Icon size={17} strokeWidth={1.75} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-400">
                      {label}
                    </p>
                    <p className="mt-1.5 break-words text-[15px] font-medium text-[#FDFBF7]">
                      {primary}
                    </p>
                    <p className="mt-1 break-words text-[14px] leading-relaxed text-white/50">
                      {secondary}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Form */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, delay: 0.1, ease: EDITORIAL_EASE }}
            className="lg:col-span-6 lg:col-start-7"
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
                className="card p-5 sm:p-10"
              >
                <span className="grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-gold-300 to-gold-500 text-[#12100B] shadow-glow-gold">
                  <CheckCircle2 size={26} strokeWidth={2} />
                </span>
                <p className="eyebrow mt-7">Reservation recorded</p>
                <h3 className="mt-4 break-words font-display text-2xl font-semibold tracking-[-0.03em] text-[#FDFBF7] sm:text-3xl">
                  Thank you, {formData.name}.
                </h3>
                <p className="mt-4 break-words text-[15px] leading-relaxed text-white/65">
                  Your private inquiry for the{' '}
                  <span className="font-medium text-gold-300">
                    {formData.edition.trim() || 'OLA Flagship'}
                  </span>{' '}
                  edition has been noted. A studio specialist will reach out to{' '}
                  <span className="font-medium text-gold-300">{formData.email}</span> to
                  confirm your viewing window.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="btn-ghost mt-8"
                >
                  <RotateCcw size={14} />
                  Modify request
                </button>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="card p-4 sm:p-9"
              >
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5 sm:mb-7">
                  <h3 className="font-display text-lg font-semibold text-[#FDFBF7]">
                    Reserve your session
                  </h3>
                  <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-white/50">
                    No obligation
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="field-label">
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Aarav Mehta"
                      className="field"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="field-label">
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="name@domain.com"
                      className="field"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-phone" className="field-label">
                      Phone Number
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 98000 00000"
                      className="field"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-edition" className="field-label">
                      Preferred Studio Edition
                    </label>
                    <input
                      id="contact-edition"
                      name="edition"
                      type="text"
                      value={formData.edition}
                      onChange={handleChange}
                      placeholder="Crimson Red · Emerald Green · Pearl White · Deep Ocean Blue"
                      className="field"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="contact-city" className="field-label">
                      City / Preferred Studio
                    </label>
                    <input
                      id="contact-city"
                      name="city"
                      type="text"
                      value={formData.city}
                      onChange={handleChange}
                      placeholder="Bengaluru · Mumbai · New Delhi"
                      className="field"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="contact-notes" className="field-label">
                      Message or Preferred Time
                    </label>
                    <textarea
                      id="contact-notes"
                      name="notes"
                      rows={3}
                      value={formData.notes}
                      onChange={handleChange}
                      placeholder="Share any questions regarding charging setup, range, or delivery timelines."
                      className="field resize-none"
                    />
                  </div>
                </div>

                {error && (
                  <p
                    role="alert"
                    className="mt-5 rounded-xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-[14px] text-red-200"
                  >
                    {error}
                  </p>
                )}

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                  <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-white/45">
                    Response within 24h
                  </span>
                  <button
                    type="submit"
                    className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500 px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#12100B] shadow-glow-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow-glow-gold"
                  >
                    <span>Request Ride</span>
                    <ArrowUpRight size={14} strokeWidth={2.4} />
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
