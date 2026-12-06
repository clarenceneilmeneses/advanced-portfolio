'use client';
import { useEffect, useRef } from 'react';
import { TechLogo, techHex } from '@/components/logos';
import { SecHead } from './About';

// "let's talk", ringed by stickers of the stack that bob on their own and
// shy away from the cursor.
const SPOTS = [
  [6, 40], [18, 58], [7, 74], [22, 86], [32, 18], [70, 14], [86, 26], [93, 50], [80, 72], [94, 84], [40, 90], [62, 92],
];

export default function Contact({ profile, socials, tech }) {
  const box = useRef(null);
  const picks = ['React', 'Supabase', 'TypeScript', 'PostgreSQL', 'Expo', 'Figma', 'Next.js', 'Tailwind CSS', 'Python', 'Shopify (Liquid)', 'Claude Code', 'Vite']
    .filter((n) => tech.some((t) => t.name === n));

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
          {profile.calendly_url && <a className="hbtn acc" href={profile.calendly_url} target="_blank" rel="noreferrer">book a call</a>}
          {profile.resume_dev_url && <a className="hbtn" href={profile.resume_dev_url} target="_blank" rel="noreferrer">resume ↓</a>}
          {gh && <a className="hbtn" href={gh.url} target="_blank" rel="noreferrer">GitHub</a>}
          {li && <a className="hbtn" href={li.url} target="_blank" rel="noreferrer">LinkedIn</a>}
        </div>
      </div>
    </section>
  );
}
