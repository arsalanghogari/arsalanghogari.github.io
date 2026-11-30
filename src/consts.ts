// Shared site-wide constants.

export const SITE = {
  name: 'Arsalan Ghogari',
  url: 'https://arsalanghogari.com',
  title: 'Arsalan Ghogari — AI, Robotics & Product',
  description:
    'Arsalan Ghogari — CS + Business at USC. Building AI products, autonomous robots, and software that scales.',
  tagline: 'Building AI products, autonomous robots, and software that scales.',
  email: 'arsalan.m.ghogari@gmail.com',
  ogImage: '/headshot.jpg',
  // Google Apps Script web-app URL that appends visitor labels to your sheet (setup: scripts/visitor-labels.gs).
  // Empty = the dialog shows only the class picker and nothing is sent.
  labelEndpoint: 'https://script.google.com/macros/s/AKfycbwQQdaWy4ZsJPYW5HMsYzj2n83q0yQBH16HC8ynhLOXchQNb1Eb0szAD8cztsdytKrC/exec',
};

export const SOCIAL = {
  github: 'https://github.com/arsalanghogari',
  linkedin: 'https://linkedin.com/in/arsalan-ghogari',
  instagram: 'https://instagram.com/arsalanghogari',
  resume: '/resume.pdf',
};

// In-page section anchors used by the header nav + command palette.
export const NAV = [
  { href: '#about', label: 'graph' },
  { href: '#/perception', label: 'perception' },
  { href: '#/robosub', label: 'robosub' },
  { href: '#/askusg', label: 'ask usg' },
  { href: '#contact', label: 'contact' },
];
