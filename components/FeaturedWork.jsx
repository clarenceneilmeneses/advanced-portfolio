import Link from 'next/link';
import { ArrowRight, ChevronRight, ExternalLink } from './icons';
import CardVideo from './CardVideo';
import { BrandMark } from './logos';

// Recent Projects on the home page: three projects shown by their film loops
// (one wide, two side by side), then everything else as a short list.
//
// Which three, and their one line, is set here by slug. Names, covers, loops
// and links still come from the CMS. A slug that is missing or unpublished
// simply drops out and the rest closes up.
const FEATURED = [
  {
    slug: 'malaya-obs',
    line: 'The booking site and back office a thirteen-villa rental business runs on.',
    video: '/work/malaya/preview-1280.mp4', // sharper cut of the CMS loop, for the wide slot
  },
  {
    slug: 'papafix-mobile',
    name: 'PapaFix',
    sub: 'Two apps & an admin panel',
    line: 'Home repairs, from the customer’s booking to the technician’s earnings.',
    stories: [['papafix-mobile', 'The apps'], ['papafix-admin', 'The admin panel']],
    tag: '2 apps live on Google Play',
    play: [
      ['Customer app', 'https://play.google.com/store/apps/details?id=com.papafix.customer'],
      ['Technician app', 'https://play.google.com/store/apps/details?id=com.papafix.technician'],
    ],
  },
  {
    slug: 'ritrato-ni-max',
    line: 'A photographer’s portfolio that opens like a shutter, and that he edits himself.',
  },
];
// Not in the list below: PapaFix's second story sits on its card, and visitors
// are already looking at the portfolio. Both stay on /projects.
const SKIP = ['papafix-admin', 'portfolio-revamped'];

// "Malaya Villas — Villa Operations…" → ["Malaya Villas", "Villa Operations…"]
function splitTitle(title = '') {
  const m = title.match(/^(.+?)\s*(?:—|–|:)\s*(.+)$/);
  return m ? [m[1], m[2]] : [title, ''];
}
const small = (url) => (url && /^\/work\/.+\.webp$/.test(url) ? url.replace(/\.webp$/, '-800.webp') : url);
const hasStory = (p) => !!p?.slug && p.published !== false;

// The Play mark in its own colours, so it reads as the store at a glance.
const PlayMark = ({ size }) => (
  <svg viewBox="0 0 24 26" width={size} height={size} aria-hidden="true">
    <path d="M2 1.5 14 13 2 24.5Z" fill="#3BCCFF" />
    <path d="M2 1.5 18 10.2 14 13Z" fill="#48FF48" />
    <path d="M2 24.5 18 15.8 14 13Z" fill="#FF3A44" />
    <path d="M18 10.2 22.5 13 18 15.8 14 13Z" fill="#FFD400" />
  </svg>
);

function Feature({ p, f, wide, bySlug }) {
  const [n, s] = splitTitle(p.title);
  const name = f.name || n;
  const sub = f.sub || s;
  const poster = wide ? p.cover_image_url : small(p.cover_image_url);
  const video = f.video || p.preview_video_url;
  const stories = (f.stories || [[p.slug, 'Read the story']]).filter(([slug]) => hasStory(bySlug[slug]));
  const link = !f.play && p.url && (p.display_url || p.url.replace(/^https?:\/\//, '').replace(/\/$/, ''));
  return (
    <article className={`feat${wide ? ' feat-wide' : ''}`}>
      <div className="feat-media">
        {video ? <CardVideo src={video} poster={poster} label={`${name}, preview`} />
          // eslint-disable-next-line @next/next/no-img-element
          : poster ? <img src={poster} alt="" /> : null}
        {f.tag && <span className="feat-tag"><PlayMark size={16} />{f.tag}</span>}
        {hasStory(p) && <Link href={`/projects/${p.slug}`} className="feat-hit" aria-label={`${name}: read the story`} tabIndex={-1} />}
      </div>
      <div className="feat-body">
        <div className="feat-head">
          <BrandMark src={p.logo_url} name={name} size={40} colored />
          <div className="min-w-0">
            <h3 className="feat-name">{name}</h3>
            {sub && <p className="feat-sub">{sub}</p>}
          </div>
        </div>
        <p className="feat-line">{f.line}</p>
        {f.play && (
          <div className="feat-play">
            {f.play.map(([label, href]) => (
              <a key={href} href={href} target="_blank" rel="noreferrer" className="feat-store" aria-label={`${label} on Google Play`}>
                <PlayMark size={24} />
                <span><small>{label}</small>Google Play</span>
              </a>
            ))}
          </div>
        )}
        <div className="feat-links">
          {stories.map(([slug, label]) => (
            <Link key={slug} href={`/projects/${slug}`} className="link-action inline-flex items-center gap-1">
              {label} <ArrowRight size={13} />
            </Link>
          ))}
          {link && (
            <a href={p.url} target="_blank" rel="noreferrer" className="link-action inline-flex items-center gap-1">
              {link} <ExternalLink size={12} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function FeaturedWork({ items }) {
  const bySlug = Object.fromEntries(items.map((p) => [p.slug, p]));
  const top = FEATURED.filter((f) => bySlug[f.slug]);
  const shown = new Set([...top.map((f) => f.slug), ...SKIP]);
  const rest = items.filter((p) => !shown.has(p.slug));
  return (
    <div className="sec-body">
      <div className="feats">
        {top.map((f, i) => <Feature key={f.slug} p={bySlug[f.slug]} f={f} wide={i === 0} bySlug={bySlug} />)}
      </div>
      {rest.length > 0 && (
        <>
          <h3 className="more-title">More work</h3>
          <ul className="more">
            {rest.map((p) => {
              const [n, s] = splitTitle(p.title);
              const inner = (
                <>
                  <BrandMark src={p.logo_url} name={n} size={36} colored />
                  <span className="more-text">
                    <span className="more-name">{n}</span>
                    {s && <span className="more-sub">{s}</span>}
                  </span>
                  {hasStory(p) && <ChevronRight size={14} className="more-go" aria-hidden="true" />}
                  {p.cover_image_url && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={small(p.cover_image_url)} alt="" loading="lazy" className="more-peek" />
                  )}
                </>
              );
              return (
                <li key={p.id}>
                  {hasStory(p) ? <Link href={`/projects/${p.slug}`} className="more-row">{inner}</Link> : <div className="more-row">{inner}</div>}
                </li>
              );
            })}
          </ul>
        </>
      )}
    </div>
  );
}
