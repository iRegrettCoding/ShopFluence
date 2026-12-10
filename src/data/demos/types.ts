/**
 * The shape of one demo website.
 *
 * Every demo under /demos/ is built from the same template
 * (src/pages/demos/[slug].astro) and one data file like bakery.ts.
 * To make a free demo for a real shop: copy the closest data file, change the
 * name, colours, items and prices, and add it to index.ts.
 */

/** Icons available to demos (drawn in src/components/demo/DemoIcon.astro) */
export type DemoIconName =
  | 'whatsapp'
  | 'clock'
  | 'truck'
  | 'gift'
  | 'calendar'
  | 'refresh'
  | 'bag'
  | 'sparkle'
  | 'pin'
  | 'phone'
  | 'star'
  | 'scissors'
  | 'heart'
  | 'arrow-right'
  | 'arrow-left';

/**
 * A button. With `href` it's a normal link (e.g. '#menu').
 * Without it, it's a demo button: clicking shows `toast`, explaining what the
 * button does on a real site (e.g. open WhatsApp with the shop's number).
 */
export interface DemoAction {
  label: string;
  href?: string;
  toast?: string;
  icon?: DemoIconName;
}

/** The colours of one mode (light or dark) of a demo */
export interface DemoPalette {
  /** Page background */
  bg: string;
  /** Cards */
  surface: string;
  /** Soft tinted panels */
  soft: string;
  /** Main text */
  ink: string;
  /** Secondary text */
  muted: string;
  /** Borders and dividers */
  line: string;
  /** Main button background, and its text colour */
  accent: string;
  accentInk: string;
  /** Eyebrows, prices and small accents */
  highlight: string;
  /** Background of the hero section (any CSS background) */
  heroBg: string;
}

/**
 * A demo's look. The colours at the top level are the mode the demo is
 * designed in (the one visitors see first); `alt` is the other mode, used
 * when a visitor flips the light/dark toggle.
 */
export interface DemoTheme extends DemoPalette {
  /** CSS font-family for headings */
  font: string;
  /** Corner radius for cards, e.g. '18px' */
  radius: string;
  /** Designed in dark mode (so `alt` is the light version) */
  dark?: boolean;
  /** The other mode's colours: dark ones for a light demo, light for a dark one */
  alt: DemoPalette;
}

/** Two colours for a soft gradient "photo" tile */
export type Swatch = [string, string];

export interface DemoTile {
  label: string;
  colors: Swatch;
}

export interface MenuSection {
  type: 'menu';
  id: string;
  eyebrow: string;
  title: string;
  intro: string;
  groups: { name: string; items: { name: string; desc?: string; price: string }[] }[];
}

export interface FeatureSection {
  type: 'feature';
  id: string;
  eyebrow: string;
  title: string;
  text: string;
  steps: string[];
  action: DemoAction;
  tiles: DemoTile[];
}

export interface ProductsSection {
  type: 'products';
  id: string;
  eyebrow: string;
  title: string;
  intro: string;
  categories: string[];
  items: { name: string; category: string; price: string; colors: Swatch; tag?: string; sizes?: string }[];
  /** Label of the button on each product */
  askLabel: string;
  /** Toast for that button. `{item}` is replaced with the product name. */
  askToast: string;
}

export interface ServicesSection {
  type: 'services';
  id: string;
  eyebrow: string;
  title: string;
  intro: string;
  groups: { name: string; icon: DemoIconName; items: { name: string; duration: string; price: string }[] }[];
}

export interface BookingSection {
  type: 'booking';
  id: string;
  eyebrow: string;
  title: string;
  text: string;
  services: string[];
  times: { time: string; taken?: boolean }[];
  /** Toast after booking. `{service}`, `{day}` and `{time}` are filled in. */
  toast: string;
}

export interface GallerySection {
  type: 'gallery';
  id: string;
  eyebrow: string;
  title: string;
  tiles: DemoTile[];
  note: string;
}

export interface ReviewsSection {
  type: 'reviews';
  id: string;
  eyebrow: string;
  title: string;
  items: { quote: string; name: string; detail: string }[];
  note: string;
}

export type DemoSection =
  | MenuSection
  | FeatureSection
  | ProductsSection
  | ServicesSection
  | BookingSection
  | GallerySection
  | ReviewsSection;

export interface DemoSite {
  /** URL: /demos/<slug>/ */
  slug: string;
  /** Kind of business, e.g. 'Bakery & café' */
  kind: string;
  name: string;
  /** Extra classes for the name in the header, e.g. letter-spacing */
  nameClass?: string;
  meta: { title: string; description: string };
  theme: DemoTheme;
  nav: { label: string; href: string }[];
  /** Main call to action (header + floating button) */
  primary: DemoAction;
  hero: {
    /**
     * collage   text left, photo collage right (bakery)
     * editorial tall arch-shaped photos left, big headline right (boutique)
     * centered  centred headline, quick-booking bar and photo row (salon)
     */
    layout: 'collage' | 'editorial' | 'centered';
    eyebrow: string;
    title: string;
    text: string;
    secondary: DemoAction;
    badge: { title: string; text: string };
    tiles: [DemoTile, DemoTile, DemoTile];
    /** Short facts shown under the buttons (editorial layout) */
    facts?: string[];
  };
  highlights: { icon: DemoIconName; title: string; text: string }[];
  sections: DemoSection[];
  visit: {
    title: string;
    address: string[];
    hours: [string, string][];
    note: string;
  };
}

/** Soft, photo-like gradient for a tile */
export const tileBg = ([a, b]: Swatch) =>
  `radial-gradient(circle at 28% 22%, rgb(255 255 255 / 0.35), transparent 42%), radial-gradient(circle at 78% 82%, ${b}, transparent 62%), linear-gradient(135deg, ${a}, ${b})`;
