export const TOTAL_FRAMES = 190;

export function getFrameUrl(index) {
  const clamped = Math.max(0, Math.min(TOTAL_FRAMES - 1, Math.round(index)));
  const num = String(clamped + 1).padStart(4, '0');
  return `/frames/frame-${num}.jpg`;
}

export const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '/' },
  { id: 'about', label: 'About', href: '/about' },
  { id: 'specs', label: 'Specs', href: '/specs' },
  { id: 'editions', label: 'Editions', href: '/editions' },
  { id: 'contact', label: 'Contact', href: '/contact' },
];

export const HERO_CHAPTERS = [
  {
    id: 'crimson',
    numeral: '01',
    edition: 'Crimson Red',
    range: [0.0, 0.24],
    anchorProgress: 0.1,
    alignment: 'center',
    eyebrow: 'EDITION 01 · CRIMSON RED',
    headline: 'OLA Electric.',
    subheadline: 'Silence, sculpted in motion.',
    body: 'A flagship electric scooter conceived with quiet restraint—aerodynamic bodywork balanced over an effortless urban chassis.',
    ctaLabel: null,
  },
  {
    id: 'emerald',
    numeral: '02',
    edition: 'Emerald Green',
    range: [0.25, 0.45],
    anchorProgress: 0.36,
    alignment: 'left',
    eyebrow: 'EDITION 02 · EMERALD GREEN',
    headline: 'Pure electric architecture.',
    subheadline: null,
    body: 'Wraparound LED blade taillight, integrated rear hub motor, and twin coil-over suspension—engineered with zero exhaust and instant torque.',
    ctaLabel: null,
  },
  {
    id: 'pearl',
    numeral: '03',
    edition: 'Pearl White',
    range: [0.46, 0.82],
    anchorProgress: 0.65,
    alignment: 'right',
    eyebrow: 'EDITION 03 · PEARL WHITE',
    headline: 'Precision in every silhouette.',
    subheadline: null,
    body: 'Twin-beam LED DRL optics frame a clean front apron, transitioning smoothly into a flat ergonomic floorboard tuned for daily poise.',
    ctaLabel: null,
  },
  {
    id: 'ocean',
    numeral: '04',
    edition: 'Deep Ocean Blue',
    range: [0.83, 1.0],
    anchorProgress: 0.92,
    alignment: 'bottom',
    eyebrow: 'EDITION 04 · DEEP OCEAN BLUE',
    headline: 'Four finishes. One electric flagship.',
    subheadline: null,
    body: 'Seamless hardware and MoveOS software—calibrated for silent acceleration and timeless road presence.',
    ctaLabel: 'Reserve a test ride',
  },
];

export const MACRO_VIEWS = [
  {
    numeral: 'I',
    title: 'Twin-Beam LED Signature',
    specHighlight: 'All-LED Projector + Flush DRL',
    caption: 'Sharp daytime running light blades integrated flush into the aerodynamic front shield.',
    image: '/frames/frame-0096.jpg',
    objectPosition: '50% 36%',
    transformOrigin: '50% 36%',
    zoomScale: 1.45,
  },
  {
    numeral: 'II',
    title: 'Rear Blade & Swingarm',
    specHighlight: 'Cast Alloy + Dual Dampers',
    caption: 'Cast alloy swingarm paired with dual rear dampers and an unmistakable crimson LED tail arc.',
    image: '/frames/frame-0128.jpg',
    objectPosition: '76% 52%',
    transformOrigin: '78% 52%',
    zoomScale: 1.48,
  },
  {
    numeral: 'III',
    title: 'Hydraulic Disc & Fork',
    specHighlight: '220 mm Ventilated Rotor · CBS',
    caption: '220 mm ventilated front disc brake with telescopic forks tuned for composed city braking.',
    image: '/frames/frame-0175.jpg',
    objectPosition: '36% 70%',
    transformOrigin: '34% 72%',
    zoomScale: 1.5,
  },
];

export const PLATFORM_PERSPECTIVES = [
  {
    id: 'optics',
    numeral: '01',
    tabLabel: 'Front Optics',
    eyebrow: 'Illumination & Aerodynamics',
    title: 'Twin-Beam LED Signature',
    spec: 'All-LED Projector · Flush Daytime Blades',
    description:
      'Dual sharp LED blades are recessed cleanly inside the sculpted front apron, casting an unmistakable light signature across twilight streets.',
    image: '/frames/frame-0096.jpg',
    objectPosition: '50% 35%',
  },
  {
    id: 'silhouette',
    numeral: '02',
    tabLabel: 'Side Silhouette',
    eyebrow: 'Battery & Ergonomics',
    title: 'Low-Slung 4.0 kWh Floorboard Core',
    spec: '195 km IDC Range · IP67 Weatherproof',
    description:
      'Mounting the lithium-ion pack deep inside the flat floorboard lowers the center of gravity, giving the chassis effortless balance at every speed.',
    image: '/frames/frame-0144.jpg',
    objectPosition: '50% 45%',
  },
  {
    id: 'powertrain',
    numeral: '03',
    tabLabel: 'Rear Drive',
    eyebrow: 'Propulsion & Tail',
    title: 'Cast Alloy Swingarm & Crimson Tail Arc',
    spec: '11 kW Peak Output · Twin Coil-Over Dampers',
    description:
      'Silent electric hub propulsion pairs with brushed cast-alloy suspension and a razor-thin wraparound crimson LED tail blade.',
    image: '/frames/frame-0128.jpg',
    objectPosition: '50% 45%',
  },
  {
    id: 'braking',
    numeral: '04',
    tabLabel: 'Chassis & Brake',
    eyebrow: 'Control & Composure',
    title: '220 mm Hydraulic Disc & Telescopic Fork',
    spec: 'Combined Braking System · High-Grip Radial',
    description:
      'Ventilated front disc braking and hydraulic telescopic forks absorb rough tarmac cleanly while preserving crisp steering feedback.',
    image: '/frames/frame-0175.jpg',
    objectPosition: '45% 55%',
  },
];

export const SPEC_GROUPS = [
  {
    category: 'Powertrain & Performance',
    items: [
      { label: 'Motor Architecture', value: '11 kW Peak Electric Hub / Drive Unit' },
      { label: 'Acceleration (0–40 km/h)', value: '2.6 Seconds' },
      { label: 'Top Speed', value: '120 km/h (Hyper Mode)' },
      { label: 'Ride Modes', value: 'Eco · Normal · Sport · Hyper' },
    ],
  },
  {
    category: 'Battery & Range',
    items: [
      { label: 'Certified Range (IDC)', value: '195 km per full charge' },
      { label: 'Battery Capacity', value: '4.0 kWh IP67 Weatherproof Lithium-Ion' },
      { label: 'Hypercharger Boost', value: '0 – 80% in 45 Minutes' },
      { label: 'Standard Home Charge', value: '4 Hours 30 Minutes (750W Portable)' },
    ],
  },
  {
    category: 'Chassis & Dynamics',
    items: [
      { label: 'Frame Architecture', value: 'Tubular Steel-Aluminium Hybrid Chassis' },
      { label: 'Front Suspension', value: 'Telescopic Hydraulic Fork' },
      { label: 'Rear Suspension', value: 'Twin Gas-Charged Coil-Over Dampers' },
      { label: 'Braking System', value: '220 mm Front Disc · Combined Braking System' },
    ],
  },
  {
    category: 'Cockpit & Intelligence',
    items: [
      { label: 'Instrument Display', value: '7-Inch High-Contrast Capacitive TFT' },
      { label: 'Operating System', value: 'MoveOS · Proximity Unlock · OTA Updates' },
      { label: 'Illumination', value: 'All-LED Twin Projector + Signature DRL' },
      { label: 'Under-Seat Storage', value: '34 Liters Illuminated Boot' },
    ],
  },
];

export const EDITIONS = [
  {
    id: 'crimson',
    numeral: '01',
    name: 'Crimson Red',
    code: 'LACQUER · RD-01',
    swatch: '#9B1C24',
    summary: 'Deep metallic carmine lacquer that catches warm studio rim light along the front fairing crease.',
    frame: '/frames/frame-0001.jpg',
    anchorProgress: 0.1,
    specs: [
      { label: 'Finish', value: 'Multi-coat Gloss Crimson' },
      { label: 'Contrast Trim', value: 'Satin Obsidian Floorboard' },
      { label: 'Sequence Range', value: 'Frames 0001 – 0048' },
    ],
  },
  {
    id: 'emerald',
    numeral: '02',
    name: 'Emerald Green',
    code: 'LACQUER · EG-02',
    swatch: '#14593C',
    summary: 'British-racing-inspired deep emerald paired with brushed silver swingarm accents and charcoal saddle.',
    frame: '/frames/frame-0075.jpg',
    anchorProgress: 0.36,
    specs: [
      { label: 'Finish', value: 'Metallic British Emerald' },
      { label: 'Contrast Trim', value: 'Brushed Alloy Swingarm' },
      { label: 'Sequence Range', value: 'Frames 0049 – 0087' },
    ],
  },
  {
    id: 'pearl',
    numeral: '03',
    name: 'Pearl White',
    code: 'LACQUER · PW-03',
    swatch: '#E8E6E0',
    summary: 'Architectural porcelain pearl emphasizing the razor-sharp crease lines and pure negative space.',
    frame: '/frames/frame-0128.jpg',
    anchorProgress: 0.65,
    specs: [
      { label: 'Finish', value: 'Mineral Satin Pearl' },
      { label: 'Contrast Trim', value: 'Graphite Saddle & Grab Rail' },
      { label: 'Sequence Range', value: 'Frames 0088 – 0158' },
    ],
  },
  {
    id: 'ocean',
    numeral: '04',
    name: 'Deep Ocean Blue',
    code: 'LACQUER · OB-04',
    swatch: '#0F4C75',
    summary: 'Nocturnal cobalt-teal pigment engineered to shift from midnight indigo to electric cyan under direct light.',
    frame: '/frames/frame-0190.jpg',
    anchorProgress: 0.92,
    specs: [
      { label: 'Finish', value: 'Deep Metallic Cobalt' },
      { label: 'Contrast Trim', value: 'Machined Alloy Wheel Lip' },
      { label: 'Sequence Range', value: 'Frames 0159 – 0190' },
    ],
  },
];

export const STUDIO_CONTACT = {
  city: 'Bengaluru Flagship Experience Studio',
  address: '100 Feet Road, Indiranagar, Bengaluru 560038',
  email: 'concierge@olaelectric-studio.example',
  phone: '+91 80 4900 1800',
  hours: 'Daily · 10:00 AM – 8:00 PM IST',
};
