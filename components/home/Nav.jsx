'use client';
import { useEffect, useState } from 'react';
import { toggleDark } from './theme';
import { Moon, Sun } from '@/components/icons';

const LINKS = [
  { id: 'about', n: '01', label: 'about' },
  { id: 'work', n: '02', label: 'works' },
  { id: 'contact', n: '03', label: 'contact' },
];

export function MiniMark({ size = 18 }) {
  // The hero's block monogram, shrunk: c, m and the red dot.
  return (
    <svg viewBox="0 0 12 5" width={size * 2.4} height={size} aria-hidden="true" className="h-minimark">
      {[[1,0],[2,0],[3,0],[0,1],[0,2],[0,3],[1,4],[2,4],[3,4],
        [5,0],[6,0],[7,0],[8,0],[5,1],[5,2],[5,3],[5,4],[7,1],[7,2],[7,3],[7,4],[9,1],[9,2],[9,3],[9,4]]
        .map(([x, y]) => <rect key={`${x}-${y}`} x={x + 0.08} y={y + 0.08} width="0.84" height="0.84" rx="0.18" />)}
      <rect className="dot" x={11.08} y={4.08} width="0.84" height="0.84" rx="0.18" />
    </svg>
  );
}

export default function Nav({ first, last }) {
  const [active, setActive] = useState('');
  const [dark, setDarkState] = useState(false);

  useEffect(() => {
    setDarkState(document.documentElement.classList.contains('dark'));
    const onTheme = (e) => setDarkState(!!e.detail);
    addEventListener('themechange', onTheme);
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    ['top', ...LINKS.map((l) => l.id)].forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => { io.disconnect(); removeEventListener('themechange', onTheme); };
  }, []);

  return (
    <header className="h-nav">
      <a href="#top" className="h-brand" aria-label="Back to top">
        <MiniMark />
        <span className="h-word">{first}<b>{last}</b></span>
      </a>
      <nav aria-label="Sections">
        {LINKS.map((l) => (
          <a key={l.id} href={`#${l.id}`} className={active === l.id ? 'on' : ''}>
            <small>{l.n}</small> {l.label}
          </a>
        ))}
        <button type="button" className="h-theme" onClick={toggleDark} aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}>
          {dark ? <Moon size={15} aria-hidden="true" /> : <Sun size={15} aria-hidden="true" />}
        </button>
      </nav>
    </header>
  );
}
