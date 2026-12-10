import type { DemoSite } from './types';

export const salon: DemoSite = {
  slug: 'salon',
  kind: 'Salon & spa',
  name: 'Glow Salon',
  meta: {
    title: 'Glow Salon — hair, nails & skin, book online (concept demo)',
    description:
      'Concept demo by ShopFluence: a salon & spa website with services and prices, online booking and a reviews section.',
  },
  theme: {
    bg: '#F4FAF7',
    surface: '#FFFFFF',
    soft: '#E6F2EE',
    ink: '#14532D',
    muted: '#3D6B53',
    line: '#D3E7DD',
    accent: '#166534',
    accentInk: '#FFFFFF',
    highlight: '#15803D',
    font: "'Space Grotesk Variable', 'Space Grotesk', sans-serif",
    radius: '24px',
    heroBg:
      'radial-gradient(ellipse 60% 55% at 90% 15%, #D7F0E4, transparent 70%), radial-gradient(ellipse 45% 40% at 0% 100%, #FCE7F3, transparent 70%), #F4FAF7',
    // Dark mode: deep forest green with fresh mint accents
    alt: {
      bg: '#0D1A14',
      surface: '#14251D',
      soft: '#1B3127',
      ink: '#ECFDF5',
      muted: '#A7C9B6',
      line: '#26412F',
      accent: '#4ADE80',
      accentInk: '#052E16',
      highlight: '#86EFAC',
      heroBg:
        'radial-gradient(ellipse 60% 55% at 90% 15%, rgb(34 197 94 / 0.16), transparent 70%), radial-gradient(ellipse 45% 40% at 0% 100%, rgb(236 72 153 / 0.12), transparent 70%), #0D1A14',
    },
  },
  nav: [
    { label: 'Services', href: '#services' },
    { label: 'Book', href: '#book' },
    { label: 'Visit', href: '#visit' },
  ],
  primary: { label: 'Book now', icon: 'calendar', href: '#book' },
  hero: {
    layout: 'centered',
    eyebrow: 'Hair · Nails · Skin',
    title: 'Book your appointment in 30 seconds.',
    text: "Pick a service, choose a time that suits you, and you're booked. No phone calls needed. Walk-ins welcome when we're free.",
    secondary: { label: 'See services & prices', href: '#services' },
    badge: { title: 'Next free slot', text: 'Today, 4:00pm' },
    tiles: [
      { label: 'Hair · from $25', colors: ['#BBF7D0', '#3FA86B'] },
      { label: 'Nails · from $22', colors: ['#FBCFE8', '#E879B5'] },
      { label: 'Skin · from $18', colors: ['#FEF3C7', '#E7B85A'] },
    ],
  },
  highlights: [
    { icon: 'calendar', title: 'Book online, any time', text: 'See free slots and book in seconds, day or night.' },
    { icon: 'whatsapp', title: 'Reminders on WhatsApp', text: 'A friendly reminder the day before your visit.' },
    { icon: 'sparkle', title: 'Free colour consultation', text: 'We talk it through before we start, at no cost.' },
  ],
  sections: [
    {
      type: 'services',
      id: 'services',
      eyebrow: 'Services & prices',
      title: 'Simple, honest pricing',
      intro: 'Prices are starting prices. Your stylist confirms the final price before starting.',
      groups: [
        {
          name: 'Hair',
          icon: 'scissors',
          items: [
            { name: 'Haircut & style', duration: '45 min', price: '$35' },
            { name: 'Blow-dry', duration: '30 min', price: '$25' },
            { name: 'Colour', duration: 'from 90 min', price: 'from $80' },
            { name: 'Keratin smoothing', duration: '2 hrs', price: 'from $120' },
          ],
        },
        {
          name: 'Nails',
          icon: 'sparkle',
          items: [
            { name: 'Manicure', duration: '40 min', price: '$22' },
            { name: 'Gel polish', duration: '50 min', price: '$30' },
            { name: 'Pedicure', duration: '50 min', price: '$28' },
            { name: 'Nail art', duration: 'add-on', price: 'from $8' },
          ],
        },
        {
          name: 'Skin',
          icon: 'heart',
          items: [
            { name: 'Express facial', duration: '30 min', price: '$35' },
            { name: 'Glow facial', duration: '60 min', price: '$60' },
            { name: 'Brow shape & tint', duration: '25 min', price: '$18' },
            { name: 'Head massage', duration: '20 min', price: '$20' },
          ],
        },
      ],
    },
    {
      type: 'booking',
      id: 'book',
      eyebrow: 'Online booking',
      title: 'Pick a time that suits you',
      text: 'Choose your service and a free slot. We confirm on WhatsApp within minutes during opening hours.',
      services: [
        'Haircut & style',
        'Blow-dry',
        'Colour',
        'Keratin smoothing',
        'Manicure',
        'Gel polish',
        'Pedicure',
        'Express facial',
        'Glow facial',
        'Brow shape & tint',
      ],
      times: [
        { time: '10:00' },
        { time: '11:30' },
        { time: '13:00', taken: true },
        { time: '14:30' },
        { time: '16:00' },
        { time: '17:30', taken: true },
        { time: '19:00' },
        { time: '20:00' },
      ],
      toast:
        'Demo booking: {service}, {day} at {time}. On your real site, this request goes straight to you on WhatsApp or email.',
    },
    {
      type: 'reviews',
      id: 'reviews',
      eyebrow: 'Google reviews',
      title: 'Our clients leave glowing',
      items: [
        {
          quote: 'Booked online at midnight, got a reminder the day before. The easiest salon visit ever.',
          name: 'Sample review',
          detail: 'Google review',
        },
        {
          quote: 'They talked me through the colour first and it came out exactly how I wanted.',
          name: 'Sample review',
          detail: 'Google review',
        },
        {
          quote: 'Clean, calm and friendly. My gel nails lasted three weeks.',
          name: 'Sample review',
          detail: 'Google review',
        },
      ],
      note: 'Sample reviews for this concept demo. On your site, these are your real Google reviews.',
    },
  ],
  visit: {
    title: 'Drop in, or book ahead',
    address: ['First floor, 7 Lake Road', 'Above the pharmacy'],
    hours: [
      ['Monday – Friday', '10am – 9pm'],
      ['Saturday', '9am – 9pm'],
      ['Sunday', '10am – 6pm'],
    ],
    note: 'Walk-ins welcome when a stylist is free. Booking ahead guarantees your time.',
  },
};
