export const APPLIANCE_CATEGORIES = [
  {
    id: 'ac',
    name: 'Air Conditioners (AC)',
    shortDesc: 'Split & Window AC wash/dry servicing, gas refilling, and cooling diagnostics.',
    services: ['Wash Service — ₹800', 'Dry Service — ₹550', 'Gas Top-up & PCB Check'],
    commonIssues: ['AC not cooling', 'Water dripping indoors', 'Unusual compressor noise'],
    baseEstimate: 'Dry ₹550 · Wash ₹800',
  },
  {
    id: 'air-cooler',
    name: 'Coolers',
    shortDesc: 'Desert and room air cooler motor, water pump, and honeycomb pad maintenance.',
    services: ['Submersible Pump Replacement', 'Honeycomb Pad Change', 'Fan Motor Oiling & Repair'],
    commonIssues: ['Pump not circulating water', 'Low air throw', 'Motor jamming or humming'],
    baseEstimate: '₹450 visit',
  },
  {
    id: 'refrigerator',
    name: 'Fridge (Refrigerators)',
    shortDesc: 'Single-door, double-door, and side-by-side fridge cooling and seal repairs.',
    services: ['Cooling Coil Inspection', 'Thermostat Calibration', 'Door Gasket Replacement'],
    commonIssues: ['Fridge not cooling properly', 'Excessive ice formation', 'Compressor not starting'],
    baseEstimate: '₹450 visit',
  },
  {
    id: 'washing-machine',
    name: 'Washing Machines',
    shortDesc: 'Automatic & Semi-Automatic drum, motor, inlet valve, and spin diagnostics.',
    services: ['Automatic Service — ₹650', 'Semi-Automatic Service — ₹500', 'Drum & Motor Repair'],
    commonIssues: ['Washing machine not working', 'Making unusual noise / vibration', 'Water not draining'],
    baseEstimate: 'Semi ₹500 · Auto ₹650',
  },
  {
    id: 'microwave',
    name: 'Micro Ovens',
    shortDesc: 'Solo, grill, and convection microwave heating, magnetron, and keypad repair.',
    services: ['Magnetron Testing', 'Touchpad & Membrane Fix', 'Turntable Motor Service'],
    commonIssues: ['Micro oven not heating', 'Sparking inside cavity', 'Display or buttons unresponsive'],
    baseEstimate: '₹450 visit',
  },
  {
    id: 'geyser',
    name: 'Geysers',
    shortDesc: 'Instant and storage water heater element, thermostat, and safety valve care.',
    services: ['Heating Element Replacement', 'Tank Descaling & Flush', 'Thermostat & Cut-off Fix'],
    commonIssues: ['Geyser not heating water', 'Water leakage from tank', 'MCB tripping on switch-on'],
    baseEstimate: '₹450 visit',
  },
  {
    id: 'water-purifier',
    name: 'RO – Purifiers',
    shortDesc: 'RO, UV, and UF purifier filter cartridge change, TDS check, and pump repair.',
    services: ['Complete Filter & RO Membrane Kit', 'TDS & Water Quality Check', 'Booster Pump Service'],
    commonIssues: ['RO purifier malfunctioning', 'Slow water flow', 'Bad taste or leakage'],
    baseEstimate: '₹450 visit',
  },
  {
    id: 'speaker',
    name: 'Speakers & Audio',
    shortDesc: 'Home theatre, soundbar, Bluetooth speaker, and amplifier board repair.',
    services: ['Amplifier IC & Power Repair', 'Woofer & Cone Servicing', 'Port & Connectivity Fix'],
    commonIssues: ['No sound or crackling audio', 'Bluetooth / AUX not connecting', 'Power supply failure'],
    baseEstimate: '₹450 visit',
  },
];

export const RATE_CARD = [
  { item: 'AC Wash Service (Jet Deep Clean)', price: '₹800', note: 'Indoor + outdoor coil wash' },
  { item: 'AC Dry Service (Filter & Blower)', price: '₹550', note: 'Routine seasonal tune-up' },
  { item: 'Washing Machine — Automatic', price: '₹650', note: 'Front & top-load servicing' },
  { item: 'Washing Machine — Semi-Automatic', price: '₹500', note: 'Wash & spin tub servicing' },
  { item: 'Home Visit & Inspection Charge', price: '₹450', note: 'Non-refundable · Adjusted on repair' },
];

export const PRODUCTS_CATALOG = [
  {
    id: 'ro-kit',
    name: 'Complete RO + UV Filter Kit',
    category: 'RO – Purifiers',
    price: '₹1,450',
    image: '/images/workshop-repair.jpg',
    desc: 'Sediment, pre-carbon, post-carbon, and 80 GPD membrane set.',
  },
  {
    id: 'stabilizer',
    name: 'Digital Voltage Stabilizer (4 kVA)',
    category: 'Air Conditioners',
    price: '₹2,690',
    image: '/images/stabilizer.jpg',
    desc: 'Heavy-duty copper winding stabilizer for up to 1.5 Ton split AC.',
  },
  {
    id: 'wm-cover',
    name: 'Waterproof Washing Machine Cover',
    category: 'Washing Machines',
    price: '₹499',
    image: '/images/wm-cover.jpg',
    desc: 'Zippered dust & splash protection for 6–8 kg machines.',
  },
  {
    id: 'ac-remote',
    name: 'Universal Multi-Brand AC Remote',
    category: 'Air Conditioners',
    price: '₹350',
    image: '/images/ac-remote.jpg',
    desc: 'Compatible with Voltas, LG, Daikin, Blue Star, Lloyd & Hitachi.',
  },
];

export const SERVICE_AREAS = ['Dehradun', 'Doiwala', 'Vikasnagar'];

export const COMPANY_INFO = {
  brandName: 'Shaan Care',
  name: 'Shaan Enterprises',
  tagline: 'Home Appliance Service, Repair & Products',
  phone: '+91 98204 51209',
  supportEmail: 'support@shaancare.in',
  address: 'Main Workshop, Shaan Enterprises, Dehradun Road',
  city: 'Dehradun, Uttarakhand',
  areas: 'Dehradun · Doiwala · Vikasnagar',
  workingDays: 'Saturday – Thursday',
  holiday: 'Friday (Weekly Off)',
  hours: '8:00 AM – 6:00 PM',
  visitCharge: 450,
  appUrl: 'http://localhost:5174',
  apkVersion: 'v1.0.0-demo',
};
