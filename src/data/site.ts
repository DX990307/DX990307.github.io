export const site = {
  name: 'Daoxuan Xu',
  tagline: 'Computer Architecture Research',
  description:
    'Ph.D. student in Computer Science at William & Mary working on GPU architecture and wafer-scale systems.',
  email: 'dxu05@wm.edu',
  github: 'https://github.com/DX990307',
  location: 'Williamsburg, Virginia, USA',
};

/** Navigation: homepage sections in page order, then the publications page. */
export const nav = [
  { href: '/#highlights', label: 'Highlights' },
  { href: '/#research', label: 'Research' },
  { href: '/#education', label: 'Education' },
  { href: '/#service', label: 'Service' },
  { href: '/publications/', label: 'Publications' },
];

export const analytics = {
  umamiWebsiteId: 'e591886e-580b-463d-ba47-2aff9220c013',
  domain: 'dx990307.github.io',
  /** Set to false after comparing location coverage with Umami. */
  showVisitorMap: true,
};
