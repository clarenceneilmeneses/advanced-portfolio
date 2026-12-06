'use client';
import { useEffect, useRef, useState } from 'react';
import { TechLogo, techHex } from '@/components/logos';

// The monogram "cm." as a 12×5 grid of blocks. On load the blocks fly in from
// all over and snap into place (a "build"); the cursor pushes them around; a
// click flips one over to show a piece of the stack.
const GLYPHS = {
  c: ['0111', '1000', '1000', '1000', '0111'],
  m: ['11110', '10101', '10101', '10101', '10101'],
  '.': ['0', '0', '0', '0', '1'],
};

function layout() {
  const out = [];
  let x = 0;
  for (const ch of ['c', 'm', '.']) {
    const g = GLYPHS[ch];
    g.forEach((row, r) => [...row].forEach((v, c) => {
      if (v === '1') out.push({ col: x + c, row: r, dot: ch === '.' });
    }));
    x += g[0].length + 1;
  }
  return { blocks: out, cols: x - 1, rows: 5 };
}
const { blocks: BLOCKS, cols: COLS, rows: ROWS } = layout();

// Deterministic "random" so the server and the browser agree on the start pose.
const rnd = (i, k) => {
  const s = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453;
  return s - Math.floor(s);
};

export default function Hero({ name, headline, tech }) {
  const grid = useRef(null);
  const els = useRef([]);
  const [ready, setReady] = useState(false);
  const [built, setBuilt] = useState(false);
  const [flipped, setFlipped] = useState(() => new Set());
  const [ms, setMs] = useState(null);

  // Build-in, then report the "compile" time like a dev server would.
  useEffect(() => {
    // Real time from navigation start to the page being interactive.
    setMs(Math.round(performance.now()));
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const a = requestAnimationFrame(() => setReady(true));
    const b = setTimeout(() => { setBuilt(true); }, reduce ? 0 : 1500);
    return () => { cancelAnimationFrame(a); clearTimeout(b); };
  }, []);

  // Cursor push: each block eases toward an offset away from the pointer.
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const g = grid.current;
    const zone = g?.closest('.hero');
    if (!g || !zone) return;
    const n = BLOCKS.length;
    const cur = BLOCKS.map(() => ({ x: 0, y: 0 }));
    let px = -1e4, py = -1e4, id = 0, step = 56, half = 24;

    const measure = () => {
      const first = els.current[0];
      if (!first) return;
      half = first.offsetWidth / 2;
      step = g.offsetWidth / COLS;
    };
    measure();

    const frame = () => {
      const R = step * 2.6;
      let moving = false;
      for (let i = 0; i < n; i++) {
        const b = BLOCKS[i];
        const cx = b.col * step + half, cy = b.row * step + half;
        const dx = cx - px, dy = cy - py, d = Math.hypot(dx, dy);
        let tx = 0, ty = 0;
        if (d < R && d > 0.01) {
          const f = (1 - d / R) ** 2 * step * 0.9;
          tx = (dx / d) * f; ty = (dy / d) * f;
        }
        const c = cur[i];
        c.x += (tx - c.x) * 0.16; c.y += (ty - c.y) * 0.16;
        if (Math.abs(tx - c.x) + Math.abs(ty - c.y) > 0.05) moving = true;
        const el = els.current[i];
        if (el) el.style.transform = `translate3d(${c.x.toFixed(2)}px, ${c.y.toFixed(2)}px, 0)`;
      }
      id = moving ? requestAnimationFrame(frame) : 0;
    };
    const kick = () => { if (!id) id = requestAnimationFrame(frame); };
    const move = (e) => {
      const r = g.getBoundingClientRect();
      px = e.clientX - r.left; py = e.clientY - r.top;
      kick();
    };
    const out = () => { px = py = -1e4; kick(); };
    zone.addEventListener('pointermove', move, { passive: true });
    zone.addEventListener('pointerleave', out);
    addEventListener('resize', measure);
    return () => {
      zone.removeEventListener('pointermove', move);
      zone.removeEventListener('pointerleave', out);
      removeEventListener('resize', measure);
      cancelAnimationFrame(id);
    };
  }, []);

  const flip = (i) => setFlipped((s) => {
    const next = new Set(s);
    next.has(i) ? next.delete(i) : next.add(i);
    return next;
  });

  const stack = tech.filter((t) => t?.name);
  const role = (headline || '').replace(/\s*\\\s*/g, ' · ');
  const all = flipped.size === BLOCKS.length;

  return (
    <section id="top" className="hero">
      <span className="hero-orb o1" aria-hidden="true" />
      <span className="hero-orb o2" aria-hidden="true" />
      <span className="hero-sq s1" aria-hidden="true" />
      <span className="hero-sq s2" aria-hidden="true" />

      <div className="hero-center">
        <div
          ref={grid}
          className={`mono${ready ? ' ready' : ''}${built ? ' built' : ''}`}
          style={{ '--cols': COLS, '--rows': ROWS }}
          role="group"
          aria-label="Monogram made of blocks. Click a block to flip it."
        >
          {BLOCKS.map((b, i) => {
            const t = b.dot ? null : stack[i % Math.max(1, stack.length)];
            const hex = t ? techHex(t.name) : null;
            return (
              <div
                key={i}
                ref={(el) => { els.current[i] = el; }}
                className="blk"
                style={{
                  left: `calc(${b.col} * var(--step))`,
                  top: `calc(${b.row} * var(--step))`,
                }}
              >
                <button
                  type="button"
                  className={`blk-in${b.dot ? ' dot' : ''}${flipped.has(i) ? ' flip' : ''}`}
                  style={{
                    '--i': i,
                    '--rx': `${Math.round((rnd(i, 1) - 0.5) * 1400)}px`,
                    '--ry': `${Math.round((rnd(i, 2) - 0.5) * 900)}px`,
                    '--rr': `${Math.round((rnd(i, 3) - 0.5) * 540)}deg`,
                  }}
                  onClick={() => flip(i)}
                  aria-label={b.dot ? 'The red dot' : `Flip to see ${t?.name || 'a tool'}`}
                  aria-pressed={flipped.has(i)}
                >
                  <span className="face front" />
                  <span className="face back" style={hex ? { color: hex } : undefined}>
                    {b.dot ? <span className="blk-hi">hi!</span> : t && <TechLogo name={t.name} size={22} />}
                    {t && <span className="blk-tip">{t.name}</span>}
                  </span>
                </button>
              </div>
            );
          })}
        </div>

        <h1 className="hero-name" data-rv>
          {name}
        </h1>
        <p className="hero-role" data-rv style={{ '--d': '120ms' }}>{role}</p>
        <p className={`hero-status${built ? ' ok' : ''}`} aria-live="polite">
          {all
            ? '✓ full stack unlocked. you clicked every block'
            : built
              ? `✓ ready in ${ms ?? 0}ms`
              : 'compiling clarence…'}
        </p>
      </div>

      <p className="hero-hint">move your cursor · click a block</p>
      <a href="#about" className="hero-down" aria-label="Scroll to about">
        <span />
      </a>
    </section>
  );
}
