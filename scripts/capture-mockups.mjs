/**
 * Captures the pictures shown in the home-page hero mockups:
 *   src/assets/mockups/bakery-desktop.webp  (Bloom Bakery at 1280px wide)
 *   src/assets/mockups/salon-phone.webp     (Glow Salon at 375px wide)
 *
 * Run it after changing a demo (src/data/demos/), with the dev server running:
 *   npm run dev            (in one terminal)
 *   npm run mockups        (in another)
 *
 * It opens each demo's still version (?embed) in a hidden Edge or Chrome
 * window, saves a screenshot, and converts it to WebP.
 * Options: BASE_URL (default http://localhost:4321), BROWSER (path to Edge/Chrome).
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import sharp from 'sharp';

const root = fileURLToPath(new URL('..', import.meta.url));
const outDir = join(root, 'src', 'assets', 'mockups');
const base = process.env.BASE_URL ?? 'http://localhost:4321';

const shots = [
  // height = how much of the page the mockup can scroll through
  { name: 'bakery-desktop', path: '/demos/bakery/', width: 1280, height: 3500 },
  { name: 'salon-phone', path: '/demos/salon/', width: 375, height: 2500 },
];

const browser =
  process.env.BROWSER ??
  [
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome',
  ].find((p) => existsSync(p));

if (!browser) {
  console.error('No Edge or Chrome found. Set BROWSER to its path.');
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
// A throwaway browser profile, so your own browser windows are never touched.
const profile = mkdtempSync(join(tmpdir(), 'mockup-capture-'));

try {
  for (const shot of shots) {
    const png = join(profile, `${shot.name}.png`);
    // Hidden browser windows can't be narrower than ~500px, so the demo is
    // loaded in a frame of exactly the right width and the picture is cropped.
    const windowWidth = Math.max(shot.width, 800);
    const page = join(profile, `${shot.name}.html`);
    writeFileSync(
      page,
      `<!doctype html><style>html,body{margin:0;background:#fff;overflow:hidden}iframe{display:block;border:0}</style>` +
        `<iframe src="${base}${shot.path}?embed" width="${shot.width}" height="${shot.height}"></iframe>`,
    );
    execFileSync(
      browser,
      [
        '--headless=new',
        `--user-data-dir=${profile}`,
        '--no-first-run',
        '--disable-gpu',
        '--hide-scrollbars',
        '--force-device-scale-factor=1',
        '--force-prefers-reduced-motion',
        '--virtual-time-budget=6000',
        `--window-size=${windowWidth},${shot.height}`,
        `--screenshot=${png}`,
        pathToFileURL(page).href,
      ],
      { stdio: 'ignore', timeout: 60_000 },
    );
    const out = join(outDir, `${shot.name}.webp`);
    const info = await sharp(png)
      .extract({ left: 0, top: 0, width: shot.width, height: shot.height })
      .webp({ quality: 90 })
      .toFile(out);
    console.log(`✓ ${shot.name}.webp  ${info.width}×${info.height}  ${(info.size / 1024).toFixed(0)} KB`);
  }
} finally {
  rmSync(profile, { recursive: true, force: true });
}
