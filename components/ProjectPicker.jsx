'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronRight, ExternalLink, Lock } from './icons';
import GlassLink from './GlassLink';
import { BrandMark } from './logos';

// Recent Projects as a picker: a quiet list (number, the project's coloured
// mark, name, what it is), each row a link to its story. From 1024px up a
// preview card sits beside the list and shows whichever row was clicked or
// focused; the card is where the motion is, playing the project's film loop.
// Below 1024px the rows stand alone and a tap opens the story.

// "Malaya Villas — Villa Operations…" → ["Malaya Villas", "Villa Operations…"]
function splitTitle(title = '') {
  const m = title.match(/^(.+?)\s*(?:—|–|:)\s*(.+)$/);
  return m ? [m[1], m[2]] : [title, ''];
}

// Covers that ship with the site come with an 800px copy for the card.
const shipped = (url) => !!url && /^\/work\/.+\.webp$/.test(url);
const small = (url) => (shipped(url) ? url.replace(/\.webp$/, '-800.webp') : url);

const no = (i) => String(i + 1).padStart(2, '0');

// The card is 16:10. The old 4:1 strip videos (…/strip.mp4) were cut for the
// photo strips this list used to have, so for those the card shows the cover.
const cardVideo = (url) => (url && !/\/strip\.mp4$/.test(url) ? url : null);

// A loop with no audio track is named …-silent.mp4 and gets no sound button.
const hasSound = (url) => !/-silent\.mp4$/.test(url);

// Speaker glyphs for the sound button (the icon set has none).
const SoundIcon = ({ on }) => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M11 5 6 9H2v6h4l5 4V5z" fill="currentColor" />
    {on ? <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" /> : <path d="m22 9-6 6M16 9l6 6" />}
  </svg>
);

// The card's film loop (preview_video_url): starts muted (so it may autoplay),
// plays only while on screen, and never for readers who ask for reduced motion
// (the cover shows instead). The sound button lives on the card, so the choice
// carries over when another project is picked.
function CardVideo({ src, poster, label, muted, onToggleSound }) {
  const ref = useRef(null);
  const [still, setStill] = useState(false);
  useEffect(() => { if (ref.current) ref.current.muted = muted; }, [muted]);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setStill(true); return; }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    });
    io.observe(v);
    return () => io.disconnect();
  }, [src]);
  if (still) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={poster} alt={label} className="pick-fade" />;
  }
  return (
    <>
      <video ref={ref} src={src} poster={poster} muted={muted} loop playsInline preload="metadata" aria-label={label} className="pick-fade" />
      {hasSound(src) && (
        <button type="button" className="pick-sound" onClick={onToggleSound}
          aria-pressed={!muted} aria-label={muted ? 'Turn sound on' : 'Turn sound off'} title={muted ? 'Sound on' : 'Sound off'}>
          <SoundIcon on={!muted} />
        </button>
      )}
    </>
  );
}

export default function ProjectPicker({ items }) {
  const [active, setActive] = useState(0);
  const [muted, setMuted] = useState(true);
  const current = items[Math.min(active, items.length - 1)];
  if (!current) return null;
  const [name, sub] = splitTitle(current.title);
  const link = current.url && (current.display_url || current.url.replace(/^https?:\/\//, '').replace(/\/$/, ''));

  return (
    <div className="sec-body pick">
      <ol className="pick-list">
        {items.map((p, i) => {
          const [n, s] = splitTitle(p.title);
          const story = p.slug && p.published !== false ? `/projects/${p.slug}` : null;
          const inner = (
            <>
              <BrandMark src={p.logo_url} name={n} size={36} colored />
              <span className="pick-text">
                <span className="pick-name">{n}</span>
                {s && <span className="pick-sub">{s}</span>}
              </span>
              <span className="pick-no">{no(i)}</span>
              {story && <ChevronRight size={14} className="pick-go" aria-hidden="true" />}
            </>
          );
          const props = {
            className: 'pick-row',
            'data-active': i === active ? '' : undefined,
            // Beside the preview card (1024px up) a click picks the row and a
            // second click opens its story; nothing changes on hover. Narrower,
            // the row is a plain link. Keyboard focus still picks it.
            onClick: (e) => {
              if (i !== active && window.matchMedia('(min-width: 1024px)').matches) {
                e.preventDefault();
                setActive(i);
              }
            },
            onFocus: (e) => { if (e.target.matches(':focus-visible')) setActive(i); },
          };
          return (
            <li key={p.id}>
              {story ? <Link href={story} {...props}>{inner}</Link> : <div tabIndex={0} {...props}>{inner}</div>}
            </li>
          );
        })}
      </ol>

      <article className="pick-card" aria-live="polite">
        <div className="pick-card-photo">
          {cardVideo(current.preview_video_url) ? (
            <CardVideo key={current.id} src={cardVideo(current.preview_video_url)} poster={small(current.cover_image_url)} label={`${name}, preview`}
              muted={muted} onToggleSound={() => setMuted((m) => !m)} />
          ) : current.cover_image_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={current.id} src={small(current.cover_image_url)} alt={`${name}, preview`} className="pick-fade" />
          ) : null}
        </div>
        <div className="pick-card-body">
          <p className="eyebrow">Project no. {no(items.indexOf(current))}{link ? ` · ${link}` : ' · Private'}</p>
          <h3 className="text-[22px] leading-tight font-semibold tracking-tight mt-1.5">{name}</h3>
          {sub && <p className="text-sm text-zinc-500 mt-1">{sub}</p>}
          <p className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300 mt-3">{current.description}</p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-5">
            {current.slug && current.published !== false && (
              <GlassLink href={`/projects/${current.slug}`} variant="filled" icon={<ArrowRight size={15} />}>
                Read the story
              </GlassLink>
            )}
            {current.url ? (
              <a href={current.url} target="_blank" rel="noreferrer" className="link-action inline-flex items-center gap-1 font-mono text-xs">
                {link} <ExternalLink size={11} />
              </a>
            ) : (
              <span className="inline-flex items-center gap-1 text-xs text-zinc-500"><Lock size={11} /> Not public</span>
            )}
          </div>
        </div>
      </article>
    </div>
  );
}
