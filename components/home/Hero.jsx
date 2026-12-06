'use client';
import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { BarChart3, Clapperboard, Code2, Database, Image as ImageIcon, Smartphone, Calendar } from '@/components/icons';
import { MiniMark } from './Nav';

// An editorial collage on a 10×7 block grid. Ink blocks are projects: hover
// one and its real screen shows through, click it to open the story. The
// whole thing builds in on load and drifts a little with the cursor.
// Positions are in block units: [x, y, w, h].
const BLOCKS = [
  { at: [0, 0, 1, 1], slug: 'portfolio-revamped', icon: Code2, z: 10 },
  { at: [1, 1.5, 4, 1], tone: 'wine', years: true, z: 4 },
  { at: [1, 2.5, 1, 1], slug: 'papafix-mobile', icon: Smartphone, z: 8 },
  { at: [5.6, 2.5, 1, 1], tone: 'wine', slug: 'nam-kpi-board', icon: BarChart3, z: 12 },
  { at: [2.5, 3.5, 1, 2], slug: 'malaya-obs', icon: Calendar, z: 6 },
  { at: [7.1, 4, 1, 1], slug: 'motion-films', icon: Clapperboard, z: 14 },
  { at: [1, 4.5, 1, 1], slug: 'papafix-admin', icon: Database, z: 9 },
  { at: [0, 6, 2, 1], hi: true, z: 5 },
  { at: [3.5, 6, 1, 1], slug: 'lumea', icon: ImageIcon, z: 11 },
];

const pos = ([x, y, w = 0, h = 0]) => ({
  left: `calc(${x} * var(--B))`,
  top: `calc(${y} * var(--B))`,
  ...(w ? { width: `calc(${w} * var(--B))` } : {}),
  ...(h ? { height: `calc(${h} * var(--B))` } : {}),
});

function Spaced({ text, at, className = '', bold = [], delay = 0 }) {
  // Each word keeps its letters evenly spread; bold words are picked by index.
  const words = text.split(' ');
  let k = delay;
  return (
    <p className={`hx-spaced ${className}`} style={pos(at)} aria-label={text}>
      {words.map((w, wi) => (
        <span key={wi} className={`w${bold.includes(wi) ? ' b' : ''}`} aria-hidden="true">
          {[...w].map((ch, ci) => <span key={ci} className="ch" style={{ '--k': k++ }}>{ch}</span>)}
        </span>
      ))}
    </p>
  );
}

export default function Hero({ profile, projects, handle }) {
  const root = useRef(null);
  const bySlug = Object.fromEntries(projects.map((p) => [p.slug, p]));
  const [first, ...rest] = (profile.name || '').toLowerCase().split(' ');
  const last = rest.pop() || '';
  const middle = rest.join(' ');

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    requestAnimationFrame(() => el.classList.add('built'));
    const done = setTimeout(() => el.classList.add('done'), 1900);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !matchMedia('(pointer: fine)').matches) return () => clearTimeout(done);
    let raf = 0, tx = 0, ty = 0, x = 0, y = 0;
    const tick = () => {
      x += (tx - x) * 0.08; y += (ty - y) * 0.08;
      el.style.setProperty('--mx', x.toFixed(3));
      el.style.setProperty('--my', y.toFixed(3));
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.001 ? requestAnimationFrame(tick) : 0;
    };
    const move = (e) => {
      const r = el.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const leave = () => { tx = ty = 0; if (!raf) raf = requestAnimationFrame(tick); };
    el.addEventListener('pointermove', move, { passive: true });
    el.addEventListener('pointerleave', leave);
    return () => { clearTimeout(done); el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); cancelAnimationFrame(raf); };
  }, []);

  return (
    <section id="top" className="hx" ref={root}>
      <span className="hx-orb o1" aria-hidden="true" />
      <span className="hx-orb o2" aria-hidden="true" />

      <div className="hx-stage">
        <span className="hx-dot" style={pos([1.18, 0.02])} aria-hidden="true" />
        <span className="hx-ring" style={pos([1.95, 0.35])} aria-hidden="true" />
        {handle && (
          <a className="hx-handle" style={pos([8.2, 0.05])} href={handle.url} target="_blank" rel="noreferrer">
            @{handle.name}
          </a>
        )}

        <Spaced text="full-stack developer" at={[0, 1.02, 9.65]} className="row" />

        {BLOCKS.map((b, i) => {
          const p = b.slug ? bySlug[b.slug] : null;
          const Icon = b.icon;
          const cover = p?.cover_image_url;
          const inner = (
            <>
              {cover && (
                // eslint-disable-next-line @next/next/no-img-element
                <img className="hx-shot" src={cover.replace(/\.webp$/, '-800.webp')} alt="" loading="lazy" />
              )}
              {b.years && (
                <span className="hx-years">
                  <span>2 0 2 2 -</span>
                  <span>n o w</span>
                </span>
              )}
              {b.hi && <span className="hx-hi">hi!</span>}
              {Icon && <Icon size={18} className="hx-ico" aria-hidden="true" />}
              {p && <span className="hx-tip">{p.title.split(/\s[—–:]\s|:\s/)[0]}</span>}
            </>
          );
          const cls = `hx-blk${b.tone ? ` ${b.tone}` : ''}${p ? ' live' : ''}`;
          const style = { ...pos(b.at), '--z': b.z, '--i': i };
          if (p) return <Link key={i} href={`/projects/${p.slug}`} className={cls} style={style} aria-label={p.title}>{inner}</Link>;
          if (b.hi) return <a key={i} href="#contact" className={`${cls} live`} style={style} aria-label="Say hi">{inner}</a>;
          return <span key={i} className={cls} style={style}>{inner}</span>;
        })}

        <span className="hx-mark" style={pos([6.72, 2.6, 1, 0.9])} aria-hidden="true"><MiniMark size={30} /></span>

        <Spaced text="web · mobile" at={[2.15, 3.18, 3.3]} className="tag" delay={20} />
        <h1 className="hx-title" style={pos([3.62, 3.55])}>
          <span>portfo</span><span>lio</span>
        </h1>
        <Spaced text="data · dashboards · motion" at={[3.75, 5.2, 6.1]} className="tag" delay={32} />
        <Spaced text="by" at={[2.2, 6.4, 1.1]} className="by" delay={50} />
        <Spaced text={[first, middle, last].filter(Boolean).join(' ')} at={[4.6, 6.4, 5.1]} className="by" bold={[0, middle ? 2 : 1]} delay={52} />
      </div>

      <p className="hx-hint">hover a block · click to open</p>
    </section>
  );
}
