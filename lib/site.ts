export const siteConfig = {
  name: 'Technike Innovations',
  shortName: 'Technike',
  motto: 'Innovating Today, Engineering Tomorrow.',
  description:
    'Technike Innovations is a next-generation technology company pioneering Artificial Intelligence, Robotics, Machine Learning, Computer Vision, IoT, Embedded Systems, Automation, and Industrial Innovation.',
  url: 'https://technike.ai',
  ogImage: 'https://technike.ai/og.png',
  email: 'hello@technike.ai',
  phone: '+1 (415) 555-0199',
  address: 'Innovation Campus, 100 Helix Boulevard, San Francisco, CA 94016',
  founded: 2016,
  social: {
    twitter: 'https://twitter.com/technike',
    linkedin: 'https://linkedin.com/company/technike',
    github: 'https://github.com/technike',
    youtube: 'https://youtube.com/@technike',
  },
};

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Products', href: '/products' },
  { label: 'Research', href: '/research' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Careers', href: '/careers' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

export type NavItem = (typeof nav)[number];
