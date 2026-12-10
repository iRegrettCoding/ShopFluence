import type { DemoSite } from './types';

const whatsappToast =
  "Demo button. On your real site, this opens WhatsApp with your number, so customers can ask before they visit.";

export const boutique: DemoSite = {
  slug: 'boutique',
  kind: 'Clothing boutique',
  name: 'THREAD & CO.',
  nameClass: 'tracking-[0.12em] text-[20px]',
  meta: {
    title: 'THREAD & CO. — festive collection, kurtas & dresses (concept demo)',
    description:
      'Concept demo by ShopFluence: a clothing boutique website with a product catalogue, new arrivals and "ask about this item" buttons.',
  },
  theme: {
    bg: '#18181B',
    surface: '#232326',
    soft: '#2E2E33',
    ink: '#FAFAFA',
    muted: '#B4B4BC',
    line: '#3F3F46',
    accent: '#EAB308',
    accentInk: '#18181B',
    highlight: '#FACC15',
    font: "'Playfair Display Variable', Georgia, serif",
    radius: '6px',
    heroBg:
      'radial-gradient(ellipse 55% 60% at 90% 10%, rgb(161 98 7 / 0.28), transparent 70%), radial-gradient(ellipse 40% 45% at 0% 100%, rgb(127 29 29 / 0.22), transparent 70%), #18181B',
    dark: true,
    // Light mode: ivory and black, with antique-gold accents
    alt: {
      bg: '#FAF8F5',
      surface: '#FFFFFF',
      soft: '#F1ECE4',
      ink: '#18181B',
      muted: '#52525B',
      line: '#E4DED4',
      accent: '#18181B',
      accentInk: '#FAFAFA',
      highlight: '#A16207',
      heroBg:
        'radial-gradient(ellipse 55% 60% at 90% 10%, rgb(234 179 8 / 0.2), transparent 70%), radial-gradient(ellipse 40% 45% at 0% 100%, rgb(190 18 60 / 0.08), transparent 70%), #FAF8F5',
    },
  },
  nav: [
    { label: 'New in', href: '#collection' },
    { label: 'Styling', href: '#styling' },
    { label: 'Visit', href: '#visit' },
  ],
  primary: { label: 'Chat on WhatsApp', icon: 'whatsapp', toast: whatsappToast },
  hero: {
    layout: 'editorial',
    eyebrow: 'New season · Limited pieces',
    title: 'The new festive collection is in store.',
    text: "Hand-picked kurtas, dresses and accessories in limited sizes. See something you love? Ask on WhatsApp and we'll hold it for you.",
    secondary: { label: 'Browse the collection', href: '#collection' },
    badge: { title: 'New this week', text: '24 pieces just arrived' },
    tiles: [
      { label: 'Festive kurtas', colors: ['#A16207', '#3B2005'] },
      { label: 'Evening dresses', colors: ['#7F1D1D', '#2A0808'] },
      { label: 'Accessories', colors: ['#52525B', '#18181B'] },
    ],
    facts: ['24 new pieces', 'Sizes XS – XXL', 'Free alterations'],
  },
  highlights: [
    { icon: 'bag', title: 'Try before you buy', text: 'Every piece is in the shop, ready to try on.' },
    { icon: 'clock', title: 'We hold items for 24 hours', text: 'Ask on WhatsApp and it waits for you.' },
    { icon: 'refresh', title: 'Easy 7-day exchanges', text: 'Wrong size? Swap it within a week.' },
  ],
  sections: [
    {
      type: 'products',
      id: 'collection',
      eyebrow: 'New in',
      title: 'The collection',
      intro: 'Limited pieces, restocked every week. Ask about sizes and colours on WhatsApp.',
      categories: ['All', 'Kurtas', 'Dresses', 'Accessories'],
      askLabel: 'Ask about this',
      askToast:
        'Demo button. On your real site, this opens WhatsApp with: “Hi! Is the {item} available?”',
      items: [
        { name: 'Emerald silk kurta', category: 'Kurtas', price: '$68', colors: ['#047857', '#022C22'], tag: 'New', sizes: 'S – XL' },
        { name: 'Midnight wrap dress', category: 'Dresses', price: '$72', colors: ['#1E3A8A', '#0B1433'], sizes: 'XS – L' },
        { name: 'Gold jhumka earrings', category: 'Accessories', price: '$24', colors: ['#FACC15', '#854D0E'], tag: 'New' },
        { name: 'Ivory chikankari kurta', category: 'Kurtas', price: '$54', colors: ['#F5F5F4', '#A8A29E'], sizes: 'S – XXL' },
        { name: 'Rust linen midi dress', category: 'Dresses', price: '$64', colors: ['#C2410C', '#431407'], tag: 'Last 2', sizes: 'S – M' },
        { name: 'Handwoven silk stole', category: 'Accessories', price: '$32', colors: ['#9F1239', '#3B0716'] },
        { name: 'Marigold block-print kurta', category: 'Kurtas', price: '$46', colors: ['#EAB308', '#7C4A03'], tag: 'New', sizes: 'S – XL' },
        { name: 'Blush tiered dress', category: 'Dresses', price: '$58', colors: ['#F9A8D4', '#9D174D'], sizes: 'XS – L' },
      ],
    },
    {
      type: 'feature',
      id: 'styling',
      eyebrow: 'Personal styling',
      title: 'Not sure what suits you?',
      text: "Book a free 20-minute styling session. We'll set aside pieces in your size before you arrive.",
      steps: ['Tell us the occasion and your size', 'We set aside pieces for you', 'Try them on, with no pressure to buy'],
      action: { label: 'Book a styling session', icon: 'whatsapp', toast: whatsappToast },
      tiles: [
        { label: 'Wedding season', colors: ['#B45309', '#2E1A05'] },
        { label: 'Office wear', colors: ['#475569', '#141A24'] },
        { label: 'Party looks', colors: ['#86198F', '#2A0730'] },
      ],
    },
    {
      type: 'reviews',
      id: 'reviews',
      eyebrow: 'Customer stories',
      title: 'Dressed for every occasion',
      items: [
        {
          quote: 'I asked about a kurta on WhatsApp and they kept it aside in my size. Beautiful quality.',
          name: 'Sample review',
          detail: 'Google review',
        },
        {
          quote: 'The styling session was so helpful. Found my outfit for my sister’s wedding in 20 minutes.',
          name: 'Sample review',
          detail: 'Google review',
        },
        {
          quote: 'Lovely pieces you won’t find anywhere else, and easy exchanges when a size didn’t fit.',
          name: 'Sample review',
          detail: 'Google review',
        },
      ],
      note: 'Sample reviews for this concept demo. On your site, these are your real Google reviews.',
    },
  ],
  visit: {
    title: 'Find us in the arcade',
    address: ['Shop 3, Park Lane Arcade', '48 Park Lane'],
    hours: [
      ['Monday', 'Closed'],
      ['Tuesday – Saturday', '11am – 8pm'],
      ['Sunday', '12pm – 6pm'],
    ],
    note: 'Trial rooms available. Alterations done in-house within 3 days.',
  },
};
