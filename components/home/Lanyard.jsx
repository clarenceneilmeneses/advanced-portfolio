'use client';
import { useEffect, useRef, useState } from 'react';
import { MiniMark } from './Nav';

// A hanging ID card. The strap swings from a fixed point at the top of the
// zone; the card swings again on its clip. It drops in the first time it's
// seen, you can drag it around, and a tap without a drag flips it.
export default function Lanyard({ profile, socials, accent }) {
  const zone = useRef(null);
  const rig = useRef(null);
  const card = useRef(null);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    const z = zone.current, r = rig.current, c = card.current;
    if (!z || !r || !c) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

    // th: strap angle (rad) · ph: card angle on the clip · y: drop offset (px)
    let th = 0, w = 0, ph = 0, w2 = 0, y = reduce ? 0 : -640, vy = 0;
    let dropped = reduce, dragging = false, id = 0, last = 0;
    const G = 24, DAMP = 1.5, K2 = 55, D2 = 4, KY = 80, DY = 12;

    const draw = () => {
      r.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) rotate(${th.toFixed(4)}rad)`;
      c.style.transform = `rotate(${ph.toFixed(4)}rad)`;
    };
    const step = (t) => {
      const dt = Math.min(0.033, last ? (t - last) / 1000 : 0.016);
      last = t;
      const swing = -G * Math.sin(th) - DAMP * w;
      if (!dragging) { w += swing * dt; th += w * dt; }
      // The card lags behind the strap, so it wobbles after the strap stops.
      w2 += (-K2 * ph - D2 * w2 - (dragging ? 0 : swing) * 0.35) * dt;
      ph += w2 * dt;
      if (dropped) { vy += (-KY * y - DY * vy) * dt; y += vy * dt; }
      draw();
      const calm = [th, w, ph, w2].every((v) => Math.abs(v) < 0.0008) && Math.abs(y) < 0.3 && Math.abs(vy) < 0.3;
      if (calm && !dragging) { id = 0; last = 0; th = w = ph = w2 = 0; y = 0; draw(); return; }
      id = requestAnimationFrame(step);
    };
    const kick = () => { if (!id && !reduce) id = requestAnimationFrame(step); };
    draw();
    if (reduce) z.classList.add('dropped');

    const io = new IntersectionObserver((es) => {
      if (es.some((e) => e.isIntersecting)) { z.classList.add('dropped'); dropped = true; w = 1.1; kick(); io.disconnect(); }
    }, { threshold: 0.25 });
    io.observe(z);

    let sx = 0, sy = 0, moved = false, lastA = 0, lastT = 0;
    const anchor = () => { const b = z.getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top }; };
    const down = (e) => {
      if (e.target.closest('a,button')) return;
      sx = e.clientX; sy = e.clientY; moved = false;
      lastT = performance.now(); lastA = th;
      c.setPointerCapture(e.pointerId);
      dragging = true; kick();
    };
    const move = (e) => {
      if (!dragging) return;
      if (!moved && Math.hypot(e.clientX - sx, e.clientY - sy) < 6) return;
      moved = true; c.classList.add('grab');
      const A = anchor();
      const a = Math.max(-1.1, Math.min(1.1, -Math.atan2(e.clientX - A.x, Math.max(40, e.clientY - A.y))));
      const now = performance.now();
      w = (a - lastA) / Math.max(0.008, (now - lastT) / 1000);
      lastA = a; lastT = now; th = a; kick();
    };
    const up = () => {
      if (!dragging) return;
      dragging = false; c.classList.remove('grab');
      w = Math.max(-6, Math.min(6, w));
      if (!moved) { setFlipped((f) => !f); w2 += 3; }
      kick();
    };
    const nudge = () => { if (!dragging) { w += (Math.random() - 0.5) * 0.5; kick(); } };
    c.addEventListener('pointerdown', down);
    c.addEventListener('pointermove', move);
    c.addEventListener('pointerup', up);
    c.addEventListener('pointercancel', up);
    c.addEventListener('pointerenter', nudge);
    return () => {
      io.disconnect(); cancelAnimationFrame(id);
      c.removeEventListener('pointerdown', down);
      c.removeEventListener('pointermove', move);
      c.removeEventListener('pointerup', up);
      c.removeEventListener('pointercancel', up);
      c.removeEventListener('pointerenter', nudge);
    };
  }, []);

  const onKey = (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setFlipped((f) => !f); }
  };

  const [first, ...rest] = (profile.name || '').split(' ');
  const roles = (profile.headline || '').split('\\').map((s) => s.trim().toLowerCase()).filter(Boolean);
  const gh = socials.find((s) => /github/i.test(s.platform));
  const li = socials.find((s) => /linkedin/i.test(s.platform));
  const handle = (u) => (u || '').replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
  const year = new Date().getFullYear();

  return (
    <div className="lan" style={{ '--card': accent }}>
      <div className="lan-zone" ref={zone}>
        <div className="lan-rig" ref={rig}>
          <svg className="lan-strap" viewBox="0 0 120 220" aria-hidden="true">
            <defs>
              <pattern id="strapText" width="12" height="60" patternUnits="userSpaceOnUse">
                <text x="6" y="10" fontSize="6.5" fill="rgba(255,255,255,.55)" fontFamily="JetBrains Mono, monospace"
                  transform="rotate(90 6 10)" letterSpacing="1">CNM·DEV</text>
              </pattern>
            </defs>
            <path d="M8 0 L22 0 L66 206 L58 206 Z" fill="var(--card)" />
            <path d="M8 0 L22 0 L66 206 L58 206 Z" fill="url(#strapText)" />
            <path d="M98 0 L112 0 L62 206 L54 206 Z" fill="var(--card-d)" />
          </svg>
          <span className="lan-clip" aria-hidden="true"><i /></span>
          <div
            className="lan-card"
            ref={card}
            tabIndex={0}
            role="button"
            aria-pressed={flipped}
            aria-label={flipped ? 'ID card, back. Press to flip to the front.' : 'ID card. Press to flip for contact details.'}
            onKeyDown={onKey}
            data-hot
          >
            <div className={`lan-flip${flipped ? ' flipped' : ''}`}>
              <div className="lan-face lan-front">
                <div className="lan-top">
                  <MiniMark size={11} />
                  <span>{first?.toLowerCase()}<b>{rest.at(-1)?.toLowerCase()}</b></span>
                </div>
                <div className="lan-photo">
                  {profile.avatar_url && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={profile.avatar_url} alt={profile.name} draggable={false} />
                  )}
                </div>
                <p className="lan-name">{profile.name}</p>
                <p className="lan-role">{roles.join(' · ')}</p>
                <dl className="lan-meta">
                  <dt>based in</dt><dd>{profile.location}</dd>
                  <dt>builds</dt><dd>web · mobile · data</dd>
                </dl>
                <div className="lan-band">
                  <Barcode />
                  <span>ID · {year}</span>
                  <span className="lan-tap">tap to flip ↻</span>
                </div>
              </div>

              <div className="lan-face lan-back">
                <p className="lan-hello">let&apos;s talk</p>
                <ul className="lan-list">
                  {profile.email && (
                    <li><small>email</small><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
                  )}
                  {gh && <li><small>github</small><a href={gh.url} target="_blank" rel="noreferrer">{handle(gh.url).replace('github.com/', '@')}</a></li>}
                  {li && <li><small>linkedin</small><a href={li.url} target="_blank" rel="noreferrer">{handle(li.url).replace('linkedin.com/in/', 'in/')}</a></li>}
                  <li><small>based in</small><span>{profile.location}</span></li>
                </ul>
                <div className="lan-btns">
                  {profile.resume_dev_url && <a href={profile.resume_dev_url} target="_blank" rel="noreferrer">web dev resume ↓</a>}
                  {profile.resume_analytics_url && <a href={profile.resume_analytics_url} target="_blank" rel="noreferrer">data analyst resume ↓</a>}
                  {profile.calendly_url && <a className="solid" href={profile.calendly_url} target="_blank" rel="noreferrer">book a 30-min call →</a>}
                </div>
                <div className="lan-band">
                  <Barcode />
                  <span>ID · {year}</span>
                  <span className="lan-tap">tap to flip ↺</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <p className="lan-hint">drag to swing · tap to flip</p>
    </div>
  );
}

function Barcode() {
  const bars = [2, 1, 1, 3, 1, 2, 1, 1, 2, 3, 1, 1, 2, 1, 3, 1, 1, 2];
  let x = 0;
  return (
    <svg viewBox="0 0 60 16" width="48" height="14" aria-hidden="true">
      {bars.map((w, i) => {
        const r = i % 2 === 0 ? <rect key={i} x={x} y="0" width={w} height="16" fill="currentColor" /> : null;
        x += w + 0.6;
        return r;
      })}
    </svg>
  );
}
