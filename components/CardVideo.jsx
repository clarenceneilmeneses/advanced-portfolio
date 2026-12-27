'use client';
import { useEffect, useRef, useState } from 'react';

// A loop with no audio track is named …-silent.mp4 and gets no sound button.
const hasSound = (url) => !/-silent\.mp4$/.test(url);

// Speaker glyphs for the sound button (the icon set has none).
const SoundIcon = ({ on }) => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M11 5 6 9H2v6h4l5 4V5z" fill="currentColor" />
    {on ? <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" /> : <path d="m22 9-6 6M16 9l6 6" />}
  </svg>
);

// A project's film loop: starts muted (so it may autoplay), plays only while
// a good part of it is on screen, and never for readers who ask for reduced
// motion (the cover shows instead).
export default function CardVideo({ src, poster, label }) {
  const ref = useRef(null);
  const [still, setStill] = useState(false);
  const [muted, setMuted] = useState(true);
  useEffect(() => { if (ref.current) ref.current.muted = muted; }, [muted]);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setStill(true); return; }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.3 });
    io.observe(v);
    return () => io.disconnect();
  }, [src]);
  if (still) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={poster} alt={label} />;
  }
  return (
    <>
      <video ref={ref} src={src} poster={poster} muted={muted} loop playsInline preload="metadata" aria-label={label} />
      {hasSound(src) && (
        <button type="button" className="feat-sound" onClick={() => setMuted((m) => !m)}
          aria-pressed={!muted} aria-label={muted ? 'Turn sound on' : 'Turn sound off'} title={muted ? 'Sound on' : 'Sound off'}>
          <SoundIcon on={!muted} />
        </button>
      )}
    </>
  );
}
