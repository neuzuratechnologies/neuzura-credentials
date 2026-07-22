export type TeamMember = {
  name: string;
  role: string;
  bio: string;
  image: string;
  social?: { label: string; href: string }[];
};

const portrait = (id: string) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=600`;

export const leadership: TeamMember[] = [
  {
    name: 'Dr. Elena Vasquez',
    role: 'Co-Founder & Chief Executive Officer',
    bio: 'Former Director of AI at a leading robotics lab. PhD in Machine Learning from Stanford. 20 years building systems that reason about the physical world.',
    image: portrait('774909'),
    social: [
      { label: 'LinkedIn', href: 'https://linkedin.com' },
      { label: 'Twitter', href: 'https://twitter.com' },
    ],
  },
  {
    name: 'Marcus Chen',
    role: 'Co-Founder & Chief Technology Officer',
    bio: 'Systems architect who has scaled platforms from zero to millions of devices. Former principal engineer at a top cloud provider. Expert in distributed systems and edge computing.',
    image: portrait('2379004'),
    social: [
      { label: 'LinkedIn', href: 'https://linkedin.com' },
      { label: 'GitHub', href: 'https://github.com' },
    ],
  },
  {
    name: 'Dr. Priya Raman',
    role: 'Chief Science Officer',
    bio: 'Led computer vision research at a national lab. 40+ peer-reviewed publications and 12 patents in perception and 3D reconstruction. PhD from MIT.',
    image: portrait('3760263'),
    social: [
      { label: 'LinkedIn', href: 'https://linkedin.com' },
      { label: 'Google Scholar', href: 'https://scholar.google.com' },
    ],
  },
  {
    name: 'Jonas Berg',
    role: 'Chief Robotics Officer',
    bio: 'Designed autonomy stacks for autonomous vehicles and warehouse robots. Former lead at a Tier-1 autonomy company. Obsessed with sim-to-real and safety.',
    image: portrait('1681010'),
    social: [
      { label: 'LinkedIn', href: 'https://linkedin.com' },
      { label: 'GitHub', href: 'https://github.com' },
    ],
  },
  {
    name: 'Amara Okafor',
    role: 'Chief Operating Officer',
    bio: 'Scaled operations across 14 countries for a global industrial firm. Expert in lean transformation and building engineering organizations that ship.',
    image: portrait('3756679'),
    social: [{ label: 'LinkedIn', href: 'https://linkedin.com' }],
  },
  {
    name: 'Hiroshi Tanaka',
    role: 'VP of Industrial Innovation',
    bio: '20 years in heavy manufacturing. Led digital transformation at three Fortune 500 industrials. Bridges the gap between the shop floor and the cloud.',
    image: portrait('789822'),
    social: [{ label: 'LinkedIn', href: 'https://linkedin.com' }],
  },
];

export const values = [
  {
    title: 'Rigor Over Hype',
    description:
      'We ship technology that works in the real world — measured, tested, and proven. No demos that fall over in production.',
  },
  {
    title: 'Ownership to the End',
    description:
      'We don\'t hand off slides. We own outcomes from whiteboard to production and beyond, with skin in the game.',
  },
  {
    title: 'Safety is a Feature',
    description:
      'Every system we build is safe by construction — for users, operators, and the public. Reliability is non-negotiable.',
  },
  {
    title: 'Open by Default',
    description:
      'Your data, your models, your code. We build transparent systems you fully own and can operate without us.',
  },
  {
    title: 'Curiosity Never Stops',
    description:
      'We invest deeply in research and learning. The best engineering comes from people who never stop being students.',
  },
  {
    title: 'Long-Term Thinking',
    description:
      'We optimize for decade-long partnerships, not quarter-long deals. Decisions we make today should still look smart in 2035.',
  },
];

export const timeline = [
  {
    year: '2016',
    title: 'Founded in a Garage',
    description:
      'Elena and Marcus incorporate Technike with a single workstation and a conviction that AI would transform the physical world.',
  },
  {
    year: '2017',
    title: 'First Computer Vision Contract',
    description:
      'Shipped our first industrial inspection system for a semiconductor fab — catching defects the human eye couldn\'t.',
  },
  {
    year: '2018',
    title: 'Robotics Division Launched',
    description:
      'Hired our first robotics engineers and built the autonomy stack that would become Kepler.',
  },
  {
    year: '2019',
    title: 'Series A & First IoT Platform',
    description:
      'Raised $18M Series A and shipped Atlas IoT, connecting our first 100,000 devices.',
  },
  {
    year: '2020',
    title: 'Innovation Lab Opens',
    description:
      'Opened the Technike Innovation Lab — a dedicated R&D facility for applied research and patents.',
  },
  {
    year: '2021',
    title: 'Series B & Global Expansion',
    description:
      'Raised $60M Series B, expanded to Europe and Asia, and crossed 300 engineers.',
  },
  {
    year: '2022',
    title: 'Helix Vision Goes GA',
    description:
      'Launched Helix Vision as a product. First 50 customers in 12 months across aerospace, automotive, and electronics.',
  },
  {
    year: '2023',
    title: '1M Devices Connected',
    description:
      'Atlas IoT crossed one million connected devices. Forge ML and Sentinel Edge launched. 30 patents filed.',
  },
  {
    year: '2024',
    title: 'Series C & 5M Devices',
    description:
      'Raised $120M Series C. Atlas IoT crossed five million devices. Kepler Robotics SDK released to partners.',
  },
];
