'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { isDark, toggleDark } from './theme';

// The works section: a drawn desk where each object is a project. Point at
// (or tap) an object to peek at it; screens flick through that project's shots.
// Coordinates are in the SVG's 1200×640 space.
const ITEMS = [
  { id: 'monitor', n: 1, slug: 'malaya-obs', label: 'booking system', at: [510, 210],
    shots: ['/work/malaya/cover.webp', '/work/malaya/guest-site.webp', '/work/malaya/about-map.webp'] },
  { id: 'laptop', n: 2, slug: 'papafix-admin', label: 'marketplace platform', at: [875, 318],
    shots: ['/work/papafix/web-cover.webp'] },
  { id: 'phone', n: 3, slug: 'papafix-mobile', label: 'mobile apps', at: [1016, 326],
    shots: ['/work/papafix/customer-app-2.webp', '/work/papafix/customer-app-1.webp', '/work/papafix/technician-app.webp'] },
  { id: 'tablet', n: 4, slug: 'nam-kpi-board', label: 'dashboards', at: [287, 333],
    shots: ['/work/nam/kpi-cover.webp', '/work/nam/inventory-cover.webp'] },
  { id: 'clapper', n: 5, slug: 'motion-films', label: 'motion films', at: [295, 238], shots: [],
    video: '/work/films/malaya-features.mp4' },
  { id: 'bag', n: 6, slug: 'lumea', label: 'online store', at: [707, 362], shots: [] },
  { id: 'note', n: 7, slug: null, label: 'say hi', at: [640, 186], shots: [] },
];

// The drawing lives in 1200×640; the frame crops the empty margins around it.
const VB = { x: 130, y: 0, w: 980, h: 630 };

const CATS = [
  { id: 'all', label: 'everything' },
  { id: 'web', label: 'web apps' },
  { id: 'mobile', label: 'mobile' },
  { id: 'data', label: 'data & dashboards' },
  { id: 'shop', label: 'e-commerce' },
  { id: 'motion', label: 'motion' },
];
const CAT_OF = {
  'malaya-obs': ['web'], 'papafix-admin': ['web'], 'papafix-mobile': ['mobile'],
  'nam-kpi-board': ['data', 'web'], 'nam-inventory-system': ['web', 'data'], lumea: ['shop'],
  'motion-films': ['motion'], 'portfolio-revamped': ['web'], 'lexus-industrial': ['web'],
  'pdao-helps': ['web', 'data'], 'nam-landing-page': ['web'],
};
const catsOf = (p) => CAT_OF[p.slug] || (/mobile|app/i.test(p.title) ? ['mobile'] : ['web']);

export const shortTitle = (t = '') => t.split(/\s[—–:]\s|:\s/)[0].trim();
const small = (src) => (src ? src.replace(/\.webp$/, '-800.webp') : src);

export default function Desk({ projects, profile }) {
  const wrap = useRef(null);
  const [active, setActive] = useState(null);
  const [found, setFound] = useState(() => new Set());
  const [frame, setFrame] = useState(0);
  const [all, setAll] = useState(false);
  const [now, setNow] = useState(null);
  const [lamp, setLamp] = useState(false);
  const touch = useRef(false);

  const bySlug = useMemo(() => Object.fromEntries(projects.map((p) => [p.slug, p])), [projects]);
  const items = ITEMS.filter((it) => !it.slug || bySlug[it.slug]);

  // Live clock + calendar (client only, so the server's time zone never leaks in).
  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const id = setInterval(tick, 15000);
    setLamp(isDark());
    const onTheme = (e) => setLamp(!!e.detail);
    addEventListener('themechange', onTheme);
    return () => { clearInterval(id); removeEventListener('themechange', onTheme); };
  }, []);

  // Screens flick through their shots while their object is active.
  useEffect(() => {
    if (!active) return;
    setFrame(0);
    const id = setInterval(() => setFrame((f) => f + 1), 1600);
    return () => clearInterval(id);
  }, [active]);

  const open = (id) => {
    setActive(id);
    setFound((s) => (s.has(id) ? s : new Set(s).add(id)));
  };
  const close = () => setActive(null);

  const go = (it) => {
    if (it.slug) window.location.href = `/projects/${it.slug}`;
    else document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  // Mouse: hover peeks, click opens. Touch: first tap peeks, the peek's button opens.
  const handlers = (it) => ({
    onPointerDown: (e) => { touch.current = e.pointerType !== 'mouse'; },
    onPointerEnter: (e) => { if (e.pointerType === 'mouse') open(it.id); },
    onFocus: () => open(it.id),
    onClick: () => { if (touch.current) open(it.id); else go(it); },
    onKeyDown: (e) => { if (e.key === 'Enter') go(it); if (e.key === 'Escape') close(); },
    tabIndex: 0,
    role: 'button',
    'aria-label': `${it.n}. ${it.slug ? shortTitle(bySlug[it.slug]?.title) : 'Contact me'}`,
    className: `dk-item${active === it.id ? ' on' : ''}`,
    'data-hot': true,
  });

  const shot = (it) => it.shots.length ? it.shots[frame % it.shots.length] : null;
  const scr = (id) => { const it = items.find((x) => x.id === id); return it ? shot(it) : null; };
  const act = items.find((x) => x.id === active);
  const total = items.length;
  const published = projects;

  return (
    <div className="desk-wrap">
      <p className="desk-prompt" data-rv>
        <span className="star" aria-hidden="true">✦</span> point at the things on my desk to take a peek{' '}
        <span className="muted">
          {found.size === total ? `(all ${total} found. you're thorough)` : `(${found.size} of ${total} found)`}
        </span>
      </p>

      <div className="desk" ref={wrap} onPointerLeave={(e) => { if (e.pointerType === 'mouse') close(); }}>
        <svg viewBox={`${VB.x} ${VB.y} ${VB.w} ${VB.h}`} className="desk-svg" role="group" aria-label="My desk. Each numbered object is a project.">
          <defs>
            <linearGradient id="cone" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#ffe9a8" stopOpacity=".75" />
              <stop offset="1" stopColor="#ffe9a8" stopOpacity="0" />
            </linearGradient>
            <clipPath id="clipMon"><rect x="372" y="222" width="276" height="158" rx="3" /></clipPath>
            <clipPath id="clipLap"><rect x="808" y="328" width="134" height="84" rx="2" /></clipPath>
            <clipPath id="clipPho"><rect x="995" y="337" width="42" height="80" rx="6" /></clipPath>
            <clipPath id="clipTab"><rect x="241" y="341" width="93" height="62" rx="3" /></clipPath>
            <filter id="soft" x="-20%" y="-20%" width="140%" height="160%">
              <feDropShadow dx="0" dy="6" stdDeviation="7" floodColor="#141a2e" floodOpacity=".12" />
            </filter>
          </defs>

          {/* floor */}
          <ellipse cx="600" cy="614" rx="440" ry="9" className="dk-shadow" />
          <line x1="110" y1="612" x2="1090" y2="612" className="dk-floor" />

          {/* lamp: its light is the theme switch */}
          <g className={`dk-lamp${lamp ? ' lit' : ''}`} onClick={toggleDark} role="button" tabIndex={0}
            aria-label={lamp ? 'Switch the lamp off (light mode)' : 'Switch the lamp on (dark mode)'}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleDark(); } }} data-hot>
            <polygon points="668,196 732,196 812,430 588,430" fill="url(#cone)" className="dk-cone" />
            <line x1="700" y1="0" x2="700" y2="160" className="dk-cord" />
            <path d="M684 160 H716 L738 196 H662 Z" className="dk-ink" />
            <ellipse cx="700" cy="197" rx="15" ry="5" className="dk-bulb" />
            <line x1="726" y1="196" x2="726" y2="232" className="dk-cord thin" />
            <circle cx="726" cy="235" r="4" className="dk-bead" />
            <text x="748" y="240" className="dk-tag">{lamp ? 'lights on?' : 'lights off?'}</text>
          </g>

          {/* calendar */}
          <g filter="url(#soft)">
            <rect x="170" y="78" width="150" height="138" rx="6" className="dk-paper" />
            <rect x="170" y="78" width="150" height="26" rx="6" className="dk-accent" />
            <rect x="170" y="96" width="150" height="8" className="dk-accent" />
            <circle cx="198" cy="76" r="4" className="dk-pin" /><circle cx="292" cy="76" r="4" className="dk-pin" />
            {now && <Calendar now={now} />}
          </g>

          {/* clock */}
          <g filter="url(#soft)">
            <circle cx="870" cy="128" r="44" className="dk-paper" />
            <circle cx="870" cy="128" r="44" className="dk-line" />
            {[...Array(12)].map((_, i) => {
              const a = (i / 12) * Math.PI * 2;
              return <line key={i} x1={870 + Math.sin(a) * 36} y1={128 - Math.cos(a) * 36} x2={870 + Math.sin(a) * 40} y2={128 - Math.cos(a) * 40} className="dk-tick" />;
            })}
            {now && <Hands now={now} />}
            <circle cx="870" cy="128" r="3" className="dk-accent" />
          </g>
          {now && <text x="870" y="194" className="dk-cap" textAnchor="middle">{manila(now)} · manila</text>}

          {/* diploma */}
          <g filter="url(#soft)">
            <rect x="950" y="82" width="140" height="104" rx="3" className="dk-ink" />
            <rect x="958" y="90" width="124" height="88" className="dk-paper" />
            <text x="1020" y="108" textAnchor="middle" className="dk-dip t">BATANGAS STATE UNIVERSITY</text>
            <text x="1020" y="128" textAnchor="middle" className="dk-dip s">Clarence Neil Meneses</text>
            <text x="1020" y="144" textAnchor="middle" className="dk-dip t">BS INFORMATION TECHNOLOGY</text>
            <text x="1020" y="154" textAnchor="middle" className="dk-dip t">BUSINESS ANALYTICS · 2026</text>
            <circle cx="1062" cy="166" r="7" className="dk-accent" />
          </g>

          {/* wall shelf: books + clapperboard */}
          <rect x="160" y="296" width="190" height="7" rx="2" className="dk-wood" />
          <path d="M180 303 v14 h10 M320 303 v14 h10" className="dk-line" />
          <rect x="180" y="250" width="16" height="46" rx="2" className="dk-slate" />
          <rect x="198" y="258" width="14" height="38" rx="2" className="dk-accent" />
          <rect x="214" y="246" width="18" height="50" rx="2" className="dk-ink" />
          <rect x="236" y="262" width="12" height="34" rx="2" className="dk-sand" transform="rotate(-10 242 296)" />

          {items.some((x) => x.id === 'clapper') && (
            <g {...handlers(items.find((x) => x.id === 'clapper'))}>
              <rect x="258" y="250" width="70" height="46" rx="3" className="dk-ink" />
              <g className="dk-clap-top">
                <rect x="256" y="238" width="74" height="12" rx="2" className="dk-ink" />
                {[0, 1, 2, 3].map((i) => <path key={i} d={`M${262 + i * 18} 238 l10 0 l-6 12 l-10 0 Z`} className="dk-paper" />)}
              </g>
              <text x="266" y="270" className="dk-clap-t">SCENE 01</text>
              <text x="266" y="284" className="dk-clap-t">TAKE ✦</text>
              <rect x="252" y="230" width="84" height="72" className="dk-hit" />
            </g>
          )}

          {/* desk */}
          <rect x="140" y="430" width="920" height="14" rx="3" className="dk-wood" />
          <rect x="140" y="442" width="920" height="5" className="dk-wood-d" />
          <path d="M210 447 L188 612 M210 447 L236 612 M990 447 L966 612 M990 447 L1014 612" className="dk-legs" />
          <g>
            <rect x="780" y="447" width="150" height="104" rx="6" className="dk-slate" />
            <line x1="780" y1="499" x2="930" y2="499" className="dk-gap" />
            <rect x="838" y="470" width="34" height="5" rx="2.5" className="dk-handle" />
            <rect x="838" y="522" width="34" height="5" rx="2.5" className="dk-handle" />
          </g>

          {/* backpack under the desk */}
          <g className="dk-deco">
            <path d="M330 612 v-62 q0 -26 30 -26 h20 q30 0 30 26 v62 Z" className="dk-slate" />
            <path d="M342 560 h56 v30 h-56 Z" className="dk-slate-d" />
            <path d="M352 524 q18 -22 36 0" className="dk-strap" />
            <circle cx="370" cy="575" r="4" className="dk-accent" />
          </g>

          {/* plant */}
          <g className="dk-deco plant">
            <path d="M176 380 q-24 -30 -6 -58 q14 22 10 58 M188 380 q-4 -46 24 -64 q4 36 -18 64 M184 382 q-30 -10 -40 -34 q28 -2 40 34" className="dk-leaf" />
            <path d="M162 384 h46 l-6 46 h-34 Z" className="dk-accent-d" />
          </g>

          {/* tablet on a stand */}
          {items.some((x) => x.id === 'tablet') && (
            <g {...handlers(items.find((x) => x.id === 'tablet'))}>
              <path d="M276 408 l-14 22 h52 l-14 -22 Z" className="dk-steel" />
              <rect x="234" y="334" width="107" height="76" rx="8" className="dk-ink" />
              <rect x="241" y="341" width="93" height="62" rx="3" className="dk-screen" />
              {scr('tablet') && <image href={scr('tablet')} x="241" y="341" width="93" height="62" preserveAspectRatio="xMidYMin slice" clipPath="url(#clipTab)" />}
            </g>
          )}

          {/* monitor + sticky note */}
          {items.some((x) => x.id === 'monitor') && (
            <g {...handlers(items.find((x) => x.id === 'monitor'))}>
              <rect x="494" y="392" width="32" height="30" className="dk-steel" />
              <rect x="452" y="421" width="116" height="9" rx="4" className="dk-steel" />
              <rect x="360" y="210" width="300" height="184" rx="10" className="dk-ink" />
              <rect x="372" y="222" width="276" height="158" rx="3" className="dk-screen" />
              {scr('monitor') && <image href={scr('monitor')} x="372" y="222" width="276" height="158" preserveAspectRatio="xMidYMin slice" clipPath="url(#clipMon)" />}
            </g>
          )}
          {items.some((x) => x.id === 'note') && (
            <g {...handlers(items.find((x) => x.id === 'note'))}>
              <g transform="rotate(6 640 214)">
                <rect x="612" y="188" width="58" height="52" className="dk-note" />
                <text x="620" y="208" className="dk-hand">say hi</text>
                <text x="620" y="226" className="dk-hand">:)</text>
              </g>
            </g>
          )}

          {/* keyboard + mouse */}
          <rect x="400" y="420" width="190" height="10" rx="3" className="dk-key" />
          <ellipse cx="616" cy="425" rx="10" ry="5" className="dk-key" />

          {/* shopping bag (Lumea) */}
          {items.some((x) => x.id === 'bag') && (
            <g {...handlers(items.find((x) => x.id === 'bag'))}>
              <path d="M676 380 q0 -30 22 -30 q22 0 22 30" className="dk-strap" />
              <path d="M664 378 h68 l4 52 h-76 Z" className="dk-bag" />
              <text x="698" y="412" textAnchor="middle" className="dk-bag-t">L</text>
            </g>
          )}

          {/* mug */}
          <g className="dk-deco mug">
            <path d="M745 396 h30 v30 q0 4 -4 4 h-22 q-4 0 -4 -4 Z" className="dk-paper dk-line" />
            <path d="M775 404 q12 0 12 9 q0 9 -12 9" className="dk-strap thin" />
            <text x="760" y="418" textAnchor="middle" className="dk-mug-t">cm.</text>
            <path className="dk-steam" d="M754 388 q-5 -8 0 -16 q5 -8 0 -16 M766 388 q-5 -8 0 -16 q5 -8 0 -16" />
          </g>

          {/* laptop */}
          {items.some((x) => x.id === 'laptop') && (
            <g {...handlers(items.find((x) => x.id === 'laptop'))}>
              <rect x="800" y="320" width="150" height="100" rx="7" className="dk-ink" />
              <rect x="808" y="328" width="134" height="84" rx="2" className="dk-screen" />
              {scr('laptop') && <image href={scr('laptop')} x="808" y="328" width="134" height="84" preserveAspectRatio="xMidYMin slice" clipPath="url(#clipLap)" />}
              <path d="M786 420 h178 l-8 10 h-162 Z" className="dk-steel" />
            </g>
          )}

          {/* phone on a stand */}
          {items.some((x) => x.id === 'phone') && (
            <g {...handlers(items.find((x) => x.id === 'phone'))}>
              <path d="M1000 430 l8 -16 h16 l8 16 Z" className="dk-steel" />
              <rect x="990" y="330" width="52" height="94" rx="10" className="dk-ink" />
              <rect x="995" y="337" width="42" height="80" rx="6" className="dk-screen" />
              {scr('phone') && <image href={scr('phone')} x="995" y="337" width="42" height="80" preserveAspectRatio="xMinYMin slice" clipPath="url(#clipPho)" />}
            </g>
          )}

          {/* numbered badges */}
          {items.map((it) => (
            <g key={it.id} className={`dk-badge${found.has(it.id) ? ' seen' : ''}${active === it.id ? ' on' : ''}`} aria-hidden="true">
              <circle cx={it.at[0]} cy={it.at[1]} r="17" className="ring" />
              <circle cx={it.at[0]} cy={it.at[1]} r="12" className="dot" />
              <text x={it.at[0]} y={it.at[1] + 4} textAnchor="middle">{it.n}</text>
            </g>
          ))}
        </svg>

        {act && (
          <Peek
            key={act.id}
            item={act}
            project={act.slug ? bySlug[act.slug] : null}
            profile={profile}
            onClose={close}
          />
        )}
      </div>

      <ul className="desk-chips" data-rv>
        {items.map((it) => (
          <li key={it.id}>
            <button
              type="button"
              className={`dchip${active === it.id ? ' on' : ''}${found.has(it.id) ? ' seen' : ''}`}
              onMouseEnter={() => open(it.id)}
              onFocus={() => open(it.id)}
              onClick={() => go(it)}
            >
              <b>{it.n}</b> {it.label}
            </button>
          </li>
        ))}
      </ul>
      <p className="desk-all" data-rv>
        otherwise, <button type="button" onClick={() => setAll(true)}>view all at once</button>{' '}
        <span className="muted">{published.length} ↓</span>
      </p>

      {all && <AllWorks projects={published} onClose={() => setAll(false)} />}
    </div>
  );
}

function Peek({ item, project, profile, onClose }) {
  const style = {
    left: `${Math.min(84, Math.max(16, ((item.at[0] - VB.x) / VB.w) * 100))}%`,
    top: `${((item.at[1] - VB.y) / VB.h) * 100}%`,
  };
  const media = project?.cover_image_url;
  return (
    <div className={`peek${item.at[1] < 300 ? " below" : ""}`} style={style} role="dialog" aria-label="Peek">
      <button type="button" className="peek-x" onClick={onClose} aria-label="Close">✕</button>
      {project ? (
        <>
          <div className="peek-media">
            {item.video ? (
              <video src={item.video} poster={item.video.replace(/\.mp4$/, '.jpg')} autoPlay muted loop playsInline />
            ) : media ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={small(media)} alt="" />
            ) : null}
            <span className="peek-n">0{item.n}</span>
          </div>
          <p className="peek-t">{shortTitle(project.title)}</p>
          <p className="peek-d">{project.description}</p>
          <p className="peek-tech">{(project.tech || '').split(',').slice(0, 4).map((s) => s.trim()).join(' · ')}</p>
          <Link href={`/projects/${project.slug}`} className="peek-go">open case study →</Link>
        </>
      ) : (
        <>
          <p className="peek-t">say hi :)</p>
          <p className="peek-d">Have a system your business needs, or a team that needs a developer? I&apos;d love to hear about it.</p>
          <a href="#contact" className="peek-go">let&apos;s talk ↓</a>
          {profile?.email && <a href={`mailto:${profile.email}`} className="peek-go ghost">{profile.email}</a>}
        </>
      )}
    </div>
  );
}

function AllWorks({ projects, onClose }) {
  const [cat, setCat] = useState('all');
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const esc = (e) => { if (e.key === 'Escape') onClose(); };
    addEventListener('keydown', esc);
    return () => { document.body.style.overflow = prev; removeEventListener('keydown', esc); };
  }, [onClose]);
  const shown = projects.filter((p) => cat === 'all' || catsOf(p).includes(cat));
  const counts = Object.fromEntries(CATS.map((c) => [c.id, c.id === 'all' ? projects.length : projects.filter((p) => catsOf(p).includes(c.id)).length]));
  return (
    <div className="allw" role="dialog" aria-modal="true" aria-label="All works">
      <div className="allw-in">
        <div className="allw-head">
          <h3>all works <span className="muted">{shown.length}</span></h3>
          <button type="button" className="allw-x" onClick={onClose}>close ✕</button>
        </div>
        <div className="allw-cats" role="tablist">
          {CATS.filter((c) => counts[c.id] > 0).map((c, i) => (
            <button key={c.id} type="button" role="tab" aria-selected={cat === c.id} className={cat === c.id ? 'on' : ''} onClick={() => setCat(c.id)}>
              <small>{c.id === 'all' ? '✳' : `2.${i}`}</small>{c.label}
            </button>
          ))}
        </div>
        <ul className="allw-grid">
          {shown.map((p, i) => (
            <li key={p.slug} style={{ '--k': i }}>
              <Link href={`/projects/${p.slug}`} className="allw-card">
                <span className="allw-img">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {p.cover_image_url && <img src={small(p.cover_image_url)} alt="" loading="lazy" />}
                </span>
                <span className="allw-t">{shortTitle(p.title)}</span>
                <span className="allw-d">{(p.tech || '').split(',').slice(0, 3).map((s) => s.trim()).join(' · ')}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="allw-foot"><Link href="/projects">open the projects page →</Link></p>
      </div>
    </div>
  );
}

function manila(d) {
  return d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Manila' }).toLowerCase();
}

function Hands({ now }) {
  const p = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: 'numeric', hourCycle: 'h23', timeZone: 'Asia/Manila' })
    .formatToParts(now);
  const h = +p.find((x) => x.type === 'hour').value, m = +p.find((x) => x.type === 'minute').value;
  const ha = ((h % 12) + m / 60) * 30, ma = m * 6;
  return (
    <>
      <line x1="870" y1="128" x2="870" y2="104" className="dk-hand-h" transform={`rotate(${ha} 870 128)`} />
      <line x1="870" y1="128" x2="870" y2="94" className="dk-hand-m" transform={`rotate(${ma} 870 128)`} />
    </>
  );
}

function Calendar({ now }) {
  const parts = Object.fromEntries(new Intl.DateTimeFormat('en-US', { year: 'numeric', month: 'numeric', day: 'numeric', timeZone: 'Asia/Manila' })
    .formatToParts(now).map((x) => [x.type, +x.value || x.value]));
  const y = parts.year, mo = parts.month - 1, today = parts.day;
  const first = new Date(y, mo, 1).getDay();
  const days = new Date(y, mo + 1, 0).getDate();
  const name = new Date(y, mo, 1).toLocaleString('en-US', { month: 'long' }).toUpperCase();
  const cells = [];
  for (let d = 1; d <= days; d++) {
    const i = first + d - 1;
    const x = 184 + (i % 7) * 20, yy = 132 + Math.floor(i / 7) * 14;
    cells.push(
      <g key={d}>
        {d === today && <circle cx={x} cy={yy - 3} r="6.5" className="dk-accent" />}
        <text x={x} y={yy} textAnchor="middle" className={`dk-cal${d === today ? ' today' : ''}`}>{d}</text>
      </g>,
    );
  }
  return (
    <>
      <text x="245" y="96" textAnchor="middle" className="dk-cal-h">{name} {y}</text>
      {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((l, i) => (
        <text key={i} x={184 + i * 20} y="118" textAnchor="middle" className="dk-cal muted">{l}</text>
      ))}
      {cells}
    </>
  );
}
