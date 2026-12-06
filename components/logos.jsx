import {
  siPostgresql, siSupabase, siPhp, siMysql, siPython, siReact, siTypescript, siNextdotjs,
  siTailwindcss, siJavascript, siHtml5, siCss, siGoogleanalytics, siGoogleads, siGithub,
  siVite, siVitest, siFigma, siShopify, siClaude, siExpo, siTanstack, siVercel, siLeaflet,
  siXendit, siNodedotjs, siBootstrap, siGsap, siGoogle, siCisco,
  siThreedotjs, siResend, siMeta, siGithubactions, siBun, siAirbnb, siMessenger, siFacebook,
  siGooglesearchconsole,
} from 'simple-icons';
import {
  BarChart3, ClipboardCheck, Clapperboard, Code2, Database, Map as MapIcon, Sheet, Smartphone, Webhook,
} from './icons';

// Logos are drawn in the text colour (the tech stack tiles are the one exception,
// see techTile below): the page is one neutral family with the accent as its
// only colour, so a row of logos reads as part of the page.

// Brand marks (simple-icons paths, 24×24). Keys are lower-cased names with
// anything in brackets dropped, so "Shopify (Liquid)" finds "shopify".
const BRAND = {
  postgresql: siPostgresql, supabase: siSupabase, php: siPhp, mysql: siMysql, python: siPython,
  react: siReact, typescript: siTypescript, 'next.js': siNextdotjs,
  'tailwind css': siTailwindcss, javascript: siJavascript, html5: siHtml5, css3: siCss, css: siCss,
  'google analytics': siGoogleanalytics, 'google ads': siGoogleads, 'git/github': siGithub,
  github: siGithub, vite: siVite, vitest: siVitest, figma: siFigma, shopify: siShopify,
  'claude code': siClaude, claude: siClaude, expo: siExpo, 'tanstack start': siTanstack,
  tanstack: siTanstack, vercel: siVercel, leaflet: siLeaflet, xendit: siXendit,
  'node.js': siNodedotjs, bootstrap: siBootstrap, gsap: siGsap, google: siGoogle, cisco: siCisco,
  'claude api': siClaude, 'three.js': siThreedotjs, resend: siResend, 'meta graph api': siMeta, meta: siMeta,
  'github actions': siGithubactions, bun: siBun,
  'airbnb ical sync': siAirbnb, airbnb: siAirbnb, 'meta business suite': siMeta, 'messenger platform': siMessenger,
  messenger: siMessenger, 'facebook pages api': siFacebook, facebook: siFacebook, 'meta ads & conversions api': siMeta,
  'google search console': siGooglesearchconsole,
};

// Skills with no logo of their own (or whose owner doesn't publish one) get a plain glyph.
// React Native shares React's atom, and two identical tiles side by side read as a mistake.
const GLYPH = {
  'react native': Smartphone,
  'rest apis': Webhook, sql: Database, 'power bi': BarChart3, 'microsoft excel': Sheet,
  excel: Sheet, 'gis mapping': MapIcon, 'uat & system testing': ClipboardCheck,
  remotion: Clapperboard, 'motion graphics': Clapperboard,
};

// Marks simple-icons doesn't carry (Microsoft pulled theirs; SQL and GIS have
// no single brand), drawn here in one colour so they also work monochrome.
// `tile` is the app-icon colour pair used by the tech stack.
const CUSTOM = {
  'power bi': {
    tile: { background: '#F2C811', color: '#252423' },
    mark: (
      <>
        <rect x="3.5" y="13" width="4.2" height="8" rx="1.2" />
        <rect x="9.9" y="8.5" width="4.2" height="12.5" rx="1.2" />
        <rect x="16.3" y="3" width="4.2" height="18" rx="1.2" />
      </>
    ),
  },
  'microsoft excel': {
    tile: { background: '#107C41', color: '#ffffff' },
    mark: (
      <>
        <rect x="12.5" y="4" width="9" height="16" rx="1.6" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <path d="M12.5 9.3h9M12.5 14.6h9M17 4v16" fill="none" stroke="currentColor" strokeWidth="1.3" opacity="0.7" />
        <rect x="2.5" y="6" width="11" height="12" rx="1.6" />
        <path d="M5.4 8.8l5.2 6.4M10.6 8.8l-5.2 6.4" fill="none" stroke="var(--tile-bg, #fff)" strokeWidth="1.9" strokeLinecap="round" />
      </>
    ),
  },
  sql: {
    tile: { background: '#2F6DB5', color: '#ffffff' },
    mark: (
      <g fill="none" stroke="currentColor" strokeWidth="1.8">
        <ellipse cx="12" cy="5.5" rx="7.5" ry="2.8" />
        <path d="M4.5 5.5v13c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8v-13" />
        <path d="M4.5 12c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8" />
      </g>
    ),
  },
  'gis mapping': {
    tile: { background: '#1A9E6E', color: '#ffffff' },
    mark: (
      <>
        <path d="M2.5 6.5l6-2.3 7 2.3 6-2.3v13.3l-6 2.3-7-2.3-6 2.3z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M15.5 6.8c-2.3 0-4 1.75-4 3.9 0 2.9 4 6.8 4 6.8s4-3.9 4-6.8c0-2.15-1.7-3.9-4-3.9zm0 5.4a1.5 1.5 0 110-3 1.5 1.5 0 010 3z" />
      </>
    ),
  },
};
CUSTOM.excel = CUSTOM['microsoft excel'];

const keyOf = (name) => (name || '').toLowerCase().replace(/\s*\(.*?\)\s*/g, ' ').trim();

export function TechLogo({ name, size = 22 }) {
  const key = keyOf(name);
  const brand = BRAND[key];
  if (brand) {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
        <path d={brand.path} />
      </svg>
    );
  }
  const custom = CUSTOM[key];
  if (custom) {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
        {custom.mark}
      </svg>
    );
  }
  const Glyph = GLYPH[key] || Code2;
  return <Glyph size={size} strokeWidth={1.75} aria-hidden="true" />;
}

// Issuer names are sentences ("Google Digital Academy (Skillshop)"), so match on a word.
export function issuerLogoName(issuer) {
  const s = (issuer || '').toLowerCase();
  if (s.includes('google')) return 'google';
  if (s.includes('cisco')) return 'cisco';
  return null;
}

// A company or project mark in a small tile.
//   *-mono.png    a silhouette, painted in the text colour through a CSS mask
//   tech:<name>   one of the tech logos above
//   anything else shown as a picture, greyed so it sits in the same family
//   no logo       the initials
// Company colours for the coloured marks (Experience): the silhouette sits in
// white on its organisation's colour, like an app icon.
const ORG_COLOUR = {
  'malaya-mono': '#7B4A2B', // Malaya Villas brown
  'nam-mono': '#1D3F8F', // NAM Builders navy
  'batstate-mono': '#C8102E', // Batangas State University red
  'fixlink-mono': '#18181b',
  'lexus-mono': '#18181b',
};
// Pictures that have a full-colour version to show instead.
const COLOUR_PICTURE = { '/logos/papafix.png': '/work/papafix/icon-customer.webp' };
// Glyph-only tools that still get a colour tile.
const GLYPH_TILE = { remotion: { background: '#0B84F3', color: '#ffffff' } };
const INK_TILE = { background: '#27272a', color: '#ffffff' };

export function BrandMark({ src, name, size = 40, round = false, colored = false }) {
  const shape = round ? 'rounded-full' : 'rounded-xl';
  const box = { width: size, height: size };
  if (colored) return <ColourMark src={src} name={name} size={size} shape={shape} box={box} />;
  // "tech:shopify" borrows a tech logo, for work best known by its platform.
  if (src && src.startsWith('tech:')) {
    return (
      <span className={`brand-mark ${shape}`} style={box} aria-hidden="true">
        <TechLogo name={src.slice(5)} size={Math.round(size * 0.5)} />
      </span>
    );
  }
  if (!src) {
    const words = (name || '?').replace(/[^A-Za-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean);
    // An acronym up front ("PDAO, City of…") is the name people know it by.
    const initials = /^[A-Z]{2,}$/.test(words[0] || '')
      ? words[0].slice(0, 2)
      : words.slice(0, 2).map((w) => w[0].toUpperCase()).join('');
    return (
      <span className={`brand-mark ${shape}`} style={{ ...box, fontSize: Math.round(size * 0.34) }} aria-hidden="true">
        {initials}
      </span>
    );
  }
  if (/-mono\.(png|svg|webp)(\?|$)/.test(src)) {
    const inset = Math.round(size * 0.2);
    const mask = `url("${src}") center / contain no-repeat`;
    return (
      <span className={`brand-mark ${shape}`} style={box} aria-hidden="true">
        <span style={{ width: size - inset * 2, height: size - inset * 2, background: 'currentColor', WebkitMask: mask, mask }} />
      </span>
    );
  }
  return (
    <span className={`brand-mark ${shape} overflow-hidden`} style={box} aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" width={size} height={size} loading="lazy" decoding="async"
        className="w-full h-full object-cover grayscale" />
    </span>
  );
}

function initialsOf(name) {
  const words = (name || '?').replace(/[^A-Za-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean);
  return /^[A-Z]{2,}$/.test(words[0] || '')
    ? words[0].slice(0, 2)
    : words.slice(0, 2).map((w) => w[0].toUpperCase()).join('');
}

function ColourMark({ src, name, size, shape, box }) {
  const cls = `brand-mark brand-mark-colour ${shape}`;
  if (src && src.startsWith('tech:')) {
    const tech = src.slice(5);
    const tile = techTile(tech) || GLYPH_TILE[keyOf(tech)] || INK_TILE;
    return (
      <span className={cls} style={{ ...box, ...tile }} aria-hidden="true">
        <TechLogo name={tech} size={Math.round(size * 0.5)} />
      </span>
    );
  }
  if (!src) {
    return (
      <span className={cls} style={{ ...box, ...INK_TILE, fontSize: Math.round(size * 0.34) }} aria-hidden="true">
        {initialsOf(name)}
      </span>
    );
  }
  const mono = src.match(/\/([^/]+)-mono\.(png|svg|webp)(\?|$)/);
  if (mono) {
    const inset = Math.round(size * 0.2);
    const mask = `url("${src}") center / contain no-repeat`;
    return (
      <span className={cls} style={{ ...box, background: ORG_COLOUR[mono[1] + '-mono'] || INK_TILE.background }} aria-hidden="true">
        <span style={{ width: size - inset * 2, height: size - inset * 2, background: '#ffffff', WebkitMask: mask, mask }} />
      </span>
    );
  }
  return (
    <span className={`${cls} overflow-hidden`} style={box} aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={COLOUR_PICTURE[src] || src} alt="" width={size} height={size} loading="lazy" decoding="async"
        className="w-full h-full object-cover" />
    </span>
  );
}

// The tech stack's app-icon tiles: the brand colour as the background, the logo
// in white (or ink, when the brand colour is too light for white to read).
// Skills without a brand mark return null and keep the plain tile.
export function techTile(name) {
  const key = keyOf(name);
  if (CUSTOM[key]) return { ...CUSTOM[key].tile, '--tile-bg': CUSTOM[key].tile.background };
  if (GLYPH_TILE[key]) return GLYPH_TILE[key];
  const brand = BRAND[key];
  if (!brand) return null;
  const n = parseInt(brand.hex, 16);
  const lum = 0.2126 * ((n >> 16) & 255) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255);
  return { background: `#${brand.hex}`, color: lum > 170 ? '#18181b' : '#ffffff' };
}
