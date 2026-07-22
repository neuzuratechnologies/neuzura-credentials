export type Testimonial = {
  quote: string;
  author: string;
  role: string;
  company: string;
  image: string;
};

const portrait = (id: string) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=200`;

export const testimonials: Testimonial[] = [
  {
    quote:
      'Technike didn\'t just build us a vision system — they rethought our entire inspection process. We catch defects we didn\'t even know we were missing, and our auditors finally have the trail they always wanted.',
    author: 'Sarah Lindqvist',
    role: 'VP of Quality',
    company: 'Meridian Aerospace',
    image: portrait('1239291'),
  },
  {
    quote:
      'The autonomous fleet rollout was the smoothest technology transition I\'ve seen in 25 years of operations. Zero downtime, real results in week one, and a partner who actually owns the outcome.',
    author: 'David Okonkwo',
    role: 'COO',
    company: 'Vellum Logistics',
    image: portrait('2182970'),
  },
  {
    quote:
      'We went from 3-day loan processing to 22 minutes. The audit trail alone was worth the project, but the capacity unlock changed how we underwrite.',
    author: 'Mei-Lin Cho',
    role: 'Head of Operations',
    company: 'Atlas Financial',
    image: portrait('7620203'),
  },
  {
    quote:
      'Technike\'s predictive maintenance platform paid for itself in the first quarter. The fact that it keeps getting smarter every week is the real gift.',
    author: 'Robert Halsey',
    role: 'Director of Asset Reliability',
    company: 'Northwind Energy',
    image: portrait('1681010'),
  },
  {
    quote:
      'They supported our IEC 62304 submission like an extension of our own team. The firmware has been flawless in the field for 18 months.',
    author: 'Dr. Anil Kapoor',
    role: 'CTO',
    company: 'Pulse Diagnostics',
    image: portrait('5439397'),
  },
  {
    quote:
      'What sets Technike apart is they consult and they build. The strategy didn\'t die in a deck — they delivered the transformation, floor by floor.',
    author: 'Greta Nielsen',
    role: 'Plant Director',
    company: 'Hanse Steel',
    image: portrait('3756679'),
  },
];

export type Partner = { name: string; industry: string };

export const partners: Partner[] = [
  { name: 'Meridian Aerospace', industry: 'Aerospace' },
  { name: 'Vellum Logistics', industry: 'Logistics' },
  { name: 'Northwind Energy', industry: 'Energy' },
  { name: 'Atlas Financial', industry: 'Financial Services' },
  { name: 'Pulse Diagnostics', industry: 'Medical Devices' },
  { name: 'Hanse Steel', industry: 'Manufacturing' },
  { name: 'Cobalt Automotive', industry: 'Automotive' },
  { name: 'Verdant Agro', industry: 'Agriculture' },
  { name: 'Helix Pharma', industry: 'Pharmaceuticals' },
  { name: 'Orbit Defense', industry: 'Defense' },
  { name: 'Tessera Semiconductors', industry: 'Semiconductors' },
  { name: 'Civitas Infrastructure', industry: 'Infrastructure' },
];

export const stats = [
  { label: 'Patents Filed', value: 38, suffix: '' },
  { label: 'Devices Connected', value: 5, suffix: 'M+' },
  { label: 'Engineers & Researchers', value: 480, suffix: '+' },
  { label: 'Robots Deployed', value: 1200, suffix: '+' },
];
