// Generates the PNG favicons and the Open Graph share image into /public.
// Run with: node scripts/generate-images.mjs
import sharp from 'sharp';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';


const pub = new URL('../public/', import.meta.url);
const out = (name) => fileURLToPath(new URL(name, pub));
const favicon = await readFile(new URL('favicon.svg', pub));
// The logo's shapes (everything inside the favicon's <svg>), reused in the share card.
const logoShapes = favicon.toString().replace(/^[\s\S]*?<svg[^>]*>|<\/svg>\s*$/g, '');

await sharp(favicon, { density: 600 }).resize(32, 32).png().toFile(out('favicon-32.png'));
await sharp(favicon, { density: 1200 })
  .resize(180, 180)
  .flatten({ background: '#0B66EE' })
  .png()
  .toFile(out('apple-touch-icon.png'));

// 1200×630 social share card, matching the site's colours.
const og = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#F1F5F9"/>
  <rect x="0" y="560" width="1200" height="70" fill="#2563EB"/>
  <g transform="translate(80 80)">
    ${logoShapes}
    <text x="88" y="36" font-family="Segoe UI, Arial, sans-serif" font-size="34" font-weight="700" fill="#0F172A">Shop<tspan fill="#2563EB">Fluence</tspan></text>
    <text x="89" y="62" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="600" letter-spacing="2.4" fill="#64748B">BUILD. GROW. SELL.</text>
  </g>
  <text font-family="Segoe UI, Arial, sans-serif" font-weight="700" fill="#0F172A" font-size="60" letter-spacing="-1.2">
    <tspan x="80" y="265">We build websites that bring</tspan>
    <tspan x="80" y="340">customers <tspan fill="#2563EB">through the door.</tspan></tspan>
  </text>
  <text x="80" y="440" font-family="Segoe UI, Arial, sans-serif" font-size="30" fill="#475569">Websites for local shops, cafés and salons — worldwide.</text>
  <text x="80" y="606" font-family="Segoe UI, Arial, sans-serif" font-size="28" font-weight="700" fill="#fff">Free demo first · No payment until you like it</text>
  <g transform="translate(1060 175) rotate(-10)">
    <circle r="95" fill="#15803D"/>
    <circle r="86" fill="none" stroke="#fff" stroke-width="2.5" stroke-dasharray="7 6"/>
    <text y="10" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="54" font-weight="700" fill="#fff">$0</text>
    <text y="42" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="800" fill="#fff" letter-spacing="0.7">UNTIL YOU LIKE IT</text>
  </g>
</svg>`;

await sharp(Buffer.from(og)).png().toFile(out('og-image.png'));
console.log('Generated favicon-32.png, apple-touch-icon.png and og-image.png in /public');
