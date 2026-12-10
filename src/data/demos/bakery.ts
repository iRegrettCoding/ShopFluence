import type { DemoSite } from './types';

const whatsappToast =
  'Demo button. On your real site, this opens WhatsApp with your number and a ready-made order message.';

export const bakery: DemoSite = {
  slug: 'bakery',
  kind: 'Bakery & café',
  name: 'Bloom Bakery',
  meta: {
    title: 'Bloom Bakery — fresh bread, pastries & custom cakes (concept demo)',
    description:
      'Concept demo by ShopFluence: a bakery & café website with a menu, WhatsApp cake orders, opening hours and directions.',
  },
  theme: {
    bg: '#FFF8F1',
    surface: '#FFFFFF',
    soft: '#FDE7D3',
    ink: '#431407',
    muted: '#7C4A32',
    line: '#F3D9C4',
    accent: '#9A3412',
    accentInk: '#FFFFFF',
    highlight: '#C2410C',
    font: "'Fraunces Variable', Georgia, serif",
    radius: '20px',
    heroBg:
      'radial-gradient(ellipse 60% 55% at 88% 18%, #FDE7D3, transparent 70%), radial-gradient(ellipse 45% 40% at 0% 100%, #FFEBD9, transparent 70%), #FFF8F1',
    // Dark mode: warm espresso with toasted-orange accents
    alt: {
      bg: '#1C1310',
      surface: '#271B16',
      soft: '#35241C',
      ink: '#FDF2E9',
      muted: '#D6B8A4',
      line: '#432C22',
      accent: '#FB923C',
      accentInk: '#1C1310',
      highlight: '#FDBA74',
      heroBg:
        'radial-gradient(ellipse 60% 55% at 88% 18%, rgb(194 65 12 / 0.24), transparent 70%), radial-gradient(ellipse 45% 40% at 0% 100%, rgb(154 52 18 / 0.18), transparent 70%), #1C1310',
    },
  },
  nav: [
    { label: 'Menu', href: '#menu' },
    { label: 'Cakes', href: '#cakes' },
    { label: 'Visit us', href: '#visit' },
  ],
  primary: { label: 'Order on WhatsApp', icon: 'whatsapp', toast: whatsappToast },
  hero: {
    layout: 'collage',
    eyebrow: 'Neighbourhood bakery & café',
    title: 'Fresh from the oven, every morning.',
    text: 'Slow-fermented sourdough, buttery pastries and celebration cakes, baked here from 6am. Order cakes for pickup, or simply WhatsApp us.',
    secondary: { label: "See today's menu", href: '#menu' },
    badge: { title: 'Open today', text: '6am – 9pm' },
    tiles: [
      { label: 'Sourdough', colors: ['#E8B07D', '#A85A2C'] },
      { label: 'Croissants', colors: ['#F7D9A8', '#D98E4A'] },
      { label: 'Celebration cakes', colors: ['#F9D1D1', '#DB8A8A'] },
    ],
  },
  highlights: [
    { icon: 'clock', title: 'Baked fresh daily', text: 'Everything on the counter is made here, every morning.' },
    { icon: 'gift', title: 'Custom cakes in 48 hours', text: 'Birthdays, anniversaries and everything in between.' },
    { icon: 'truck', title: 'Pickup or local delivery', text: 'Collect from the counter, or we bring it to you.' },
  ],
  sections: [
    {
      type: 'menu',
      id: 'menu',
      eyebrow: 'Today at the counter',
      title: 'Our menu',
      intro: 'Baked fresh every morning, while it lasts. Ask us about vegan and gluten-free options.',
      groups: [
        {
          name: 'Breads',
          items: [
            { name: 'Sourdough loaf', desc: '24-hour slow ferment', price: '$6' },
            { name: 'Seeded rye', desc: 'Sunflower, flax & pumpkin', price: '$6.50' },
            { name: 'Baguette', price: '$3.50' },
            { name: 'Focaccia slice', desc: 'Rosemary & sea salt', price: '$4' },
          ],
        },
        {
          name: 'Pastries',
          items: [
            { name: 'Butter croissant', price: '$3.50' },
            { name: 'Pain au chocolat', price: '$4' },
            { name: 'Cinnamon roll', desc: 'With cream-cheese glaze', price: '$4' },
            { name: 'Almond croissant', price: '$4.50' },
          ],
        },
        {
          name: 'Cakes & sweets',
          items: [
            { name: 'Celebration cake', desc: 'Serves 8–10, made to order', price: 'from $35' },
            { name: 'Carrot cake slice', price: '$5' },
            { name: 'Lemon tart', price: '$4.50' },
            { name: 'Chocolate brownie', price: '$3' },
          ],
        },
      ],
    },
    {
      type: 'feature',
      id: 'cakes',
      eyebrow: 'Custom cakes',
      title: 'Your cake, made to order',
      text: "Tell us the occasion and we'll design it with you. Order at least 48 hours ahead.",
      steps: ['Message us the date and occasion', 'Pick a flavour, size and design', 'Collect it fresh, or we deliver'],
      action: { label: 'Order a cake on WhatsApp', icon: 'whatsapp', toast: whatsappToast },
      tiles: [
        { label: 'Birthday cakes', colors: ['#FBD5D5', '#E59A9A'] },
        { label: 'Tiered cakes', colors: ['#FFF1DC', '#E9C48F'] },
        { label: 'Cupcakes', colors: ['#E9D5FF', '#B18BE0'] },
      ],
    },
    {
      type: 'gallery',
      id: 'gallery',
      eyebrow: 'From our kitchen',
      title: 'Come for the smell of fresh bread',
      tiles: [
        { label: 'Morning bakes', colors: ['#EDBB8A', '#9C5527'] },
        { label: 'The cake counter', colors: ['#FAD4D4', '#D98585'] },
        { label: 'Coffee & pastries', colors: ['#C8A27C', '#6B4226'] },
        { label: 'Our bakers', colors: ['#FCE3C4', '#D9A066'] },
        { label: 'The shop', colors: ['#F5D0A9', '#B9733D'] },
      ],
      note: "On your site, this gallery shows your own photos of your shop and what you bake.",
    },
    {
      type: 'reviews',
      id: 'reviews',
      eyebrow: 'Kind words',
      title: 'Loved by the neighbourhood',
      items: [
        {
          quote: 'The sourdough is the best in town, and the birthday cake they made for my daughter was perfect.',
          name: 'Sample review',
          detail: 'Google review',
        },
        {
          quote: 'Ordered a cake on WhatsApp in two minutes. Picked it up on Saturday, exactly as we asked.',
          name: 'Sample review',
          detail: 'Google review',
        },
        {
          quote: 'My morning stop for a croissant and coffee. Friendly people, always fresh.',
          name: 'Sample review',
          detail: 'Google review',
        },
      ],
      note: 'Sample reviews for this concept demo. On your site, these are your real Google reviews.',
    },
  ],
  visit: {
    title: 'Come say hello',
    address: ['12 Market Street', 'Old Town'],
    hours: [
      ['Monday – Friday', '6am – 9pm'],
      ['Saturday', '7am – 9pm'],
      ['Sunday', '7am – 6pm'],
    ],
    note: 'Fresh bread from 6am. Cakes can be collected any time we are open.',
  },
};
