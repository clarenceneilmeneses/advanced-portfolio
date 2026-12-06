'use client';
import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { TechLogo, techHex } from '@/components/logos';
import { SecHead } from './About';

// The closing section and footer: a big "let's talk", ringed by stickers of
// the stack that bob on their own and shy away from the cursor, and a tuko
// (house gecko) that wanders along the bottom edge.
const SPOTS = [
  [6, 34], [17, 46], [6, 60], [17, 70], [30, 30], [72, 30], [86, 36], [94, 50], [82, 60], [94, 70], [36, 72], [64, 72],
];
const PICKS = ['React', 'Supabase', 'TypeScript', 'PostgreSQL', 'Expo', 'Figma', 'Next.js', 'Tailwind CSS', 'Python', 'Shopify (Liquid)', 'Claude Code', 'Vite'];

export default function Contact({ profile, socials, tech }) {
  const box = useRef(null);
  const picks = PICKS.filter((n) => tech.some((t) => t.name === n));

  useEffect(() => {
    const el = box.current;
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches || !matchMedia('(pointer: fine)').matches) return;
    const st = [...el.querySelectorAll('.stk')];
    const move = (e) => {
      for (const s of st) {
        const r = s.getBoundingClientRect();
        const dx = r.left + r.width / 2 - e.clientX, dy = r.top + r.height / 2 - e.clientY;
        const d = Math.hypot(dx, dy), R = 160;
        const f = d < R ? ((1 - d / R) ** 2) * 50 : 0;
        s.style.setProperty('--px', `${((dx / (d || 1)) * f).toFixed(1)}px`);
        s.style.setProperty('--py', `${((dy / (d || 1)) * f).toFixed(1)}px`);
      }
    };
    el.addEventListener('pointermove', move, { passive: true });
    return () => el.removeEventListener('pointermove', move);
  }, []);

  const gh = socials.find((s) => /github/i.test(s.platform));
  const li = socials.find((s) => /linkedin/i.test(s.platform));

  return (
    <section id="contact" className="hsec contact" ref={box}>
      <SecHead n="03" label="contact" />
      <div className="stickers" aria-hidden="true">
        {picks.map((n, i) => (
          <span key={n} className="stk" style={{ left: `${SPOTS[i][0]}%`, top: `${SPOTS[i][1]}%`, '--k': i, color: techHex(n) || undefined }}>
            <TechLogo name={n} size={22} />
          </span>
        ))}
      </div>
      <div className="contact-in">
        <h2 className="talk" data-rv>
          <span>let&apos;s</span> <span className="acc">talk</span>
        </h2>
        <p className="contact-p" data-rv style={{ '--d': '120ms' }}>
          Have a system your business needs, or a team that needs a developer? I build booking systems,
          back offices, dashboards and mobile apps, from {profile.location}.
        </p>
        <div className="contact-btns" data-rv style={{ '--d': '220ms' }}>
          {profile.email && <a className="hbtn solid" href={`mailto:${profile.email}`}>{profile.email}</a>}
          {profile.resume_dev_url && <a className="hbtn solid" href={profile.resume_dev_url} target="_blank" rel="noreferrer">Download CV</a>}
          {profile.calendly_url && <a className="hbtn" href={profile.calendly_url} target="_blank" rel="noreferrer">Book a call</a>}
          {gh && <a className="hbtn" href={gh.url} target="_blank" rel="noreferrer">GitHub</a>}
          {li && <a className="hbtn" href={li.url} target="_blank" rel="noreferrer">LinkedIn</a>}
        </div>
      </div>

      <div className="tuko-track" aria-hidden="true">
        <Tuko />
      </div>
      <footer className="h-foot">
        <span>© {new Date().getFullYear()} {profile.name} · {profile.location}</span>
        <span>
          <Link href="/projects">all projects</Link>{' · '}
          layout inspired by <a href="https://kenzakarly.com" target="_blank" rel="noreferrer">kenzakarly.com</a>
        </span>
      </footer>
    </section>
  );
}

// A little house gecko, drawn facing right; its legs step while it walks.
function Tuko() {
  return (
    <svg className="tuko" viewBox="0 0 200 60" width="150" height="45">
      <path className="tail" d="M70 34 C48 36 26 30 4 38 C26 34 48 42 72 40 Z" />
      <g className="leg l1"><path d="M84 38 l-10 14 l-6 2 M74 52 l-2 5 M74 52 l4 4" /></g>
      <g className="leg l2"><path d="M130 38 l12 13 l6 1 M142 51 l1 5 M142 51 l-4 4" /></g>
      <g className="leg l3"><path d="M90 30 l-12 -12 l-6 -1 M78 18 l-2 -5 M78 18 l4 -4" /></g>
      <g className="leg l4"><path d="M126 30 l10 -12 l6 -2 M136 18 l1 -5 M136 18 l-4 -3" /></g>
      <ellipse className="body" cx="108" cy="34" rx="40" ry="11" />
      <ellipse className="head" cx="156" cy="32" rx="18" ry="11" />
      <circle className="eye" cx="163" cy="28" r="3.2" />
      <circle className="pupil" cx="164" cy="28" r="1.4" />
      {[86, 98, 110, 122, 134].map((x) => <circle key={x} className="spot" cx={x} cy={31 + (x % 3)} r="2.2" />)}
    </svg>
  );
}
