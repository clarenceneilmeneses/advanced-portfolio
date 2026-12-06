import { getPortfolioData } from '@/lib/publicData';
import Link from 'next/link';
import './home.css';
import { accentStyle } from '@/components/portfolioSections';
import AppStack from '@/components/AppStack';
import ProjectPicker from '@/components/ProjectPicker';
import Motion from '@/components/home/Motion';
import Nav from '@/components/home/Nav';
import Hero from '@/components/home/Hero';
import About, { SecHead } from '@/components/home/About';
import Contact from '@/components/home/Contact';
import CountUp from '@/components/home/CountUp';

// ISR: regenerated in the background at most once a minute.
export const revalidate = 60;

export async function generateMetadata() {
  const { profile } = await getPortfolioData();
  const name = profile?.name || 'Portfolio';
  const title = `${name} - ${profile?.headline?.split('\\')[1]?.trim() || 'Portfolio'}`;
  const description = (profile?.about || '').split(/\n/)[0].slice(0, 160);
  return {
    title,
    description,
    alternates: { canonical: '/' },
    openGraph: {
      title,
      description,
      type: 'profile',
      // Image comes from app/opengraph-image.jsx (generated from CMS content)
    },
    twitter: { card: 'summary_large_image', title, description },
  };
}

export default async function Home() {
  const data = await getPortfolioData();
  const { profile, socials } = data;

  if (!profile) {
    return (
      <main className="max-w-xl mx-auto px-4 py-24 text-center">
        <h1 className="text-xl font-bold">Nothing here yet</h1>
        <p className="text-sm text-zinc-500 mt-2">
          Run <code className="font-mono">supabase/schema.sql</code> and{' '}
          <code className="font-mono">supabase/seed.sql</code> in your Supabase SQL editor,
          then manage content from the{' '}
          <Link href="/admin" className="underline">admin panel</Link>.
        </p>
      </main>
    );
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    email: profile.email ? `mailto:${profile.email}` : undefined,
    address: profile.location,
    image: profile.avatar_url || undefined,
    jobTitle: profile.headline,
    sameAs: socials.map((s) => s.url),
  };

  const { tech, projects, stats, highlights } = data;
  const published = projects.filter((p) => p.published !== false && p.slug);
  const featured = published.filter((p) => p.featured);
  // The page's one colour is the access card's red from the CMS.
  const card = highlights.find((h) => h.kind === 'access_card')?.card_color;
  const acc = /^#[0-9a-f]{6}$/i.test(card || '') ? card : '#d0112b';
  const words = (profile.name || '').split(' ');
  const gh = socials.find((s) => /github/i.test(s.platform));
  const handle = gh ? { url: gh.url, name: gh.url.replace(/\/$/, '').split('/').pop() } : null;

  return (
    <main className="h-root" style={{ '--acc': acc, ...(accentStyle(acc) || {}) }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Motion />
      <Nav first={words[0]?.toLowerCase()} last={words.at(-1)?.toLowerCase()} />

      <Hero profile={profile} projects={published} handle={handle} />

      <About data={data} />

      <section id="work" className="hsec work">
        <SecHead n="02" label="my works" />
        <div className="work-top">
          <h2 className="work-h" data-rv>I build for people.</h2>
          <Link href="/projects" className="work-all" data-rv>view all projects →</Link>
        </div>
        <p className="work-sub" data-rv style={{ '--d': '100ms' }}>
          the systems small businesses actually run on.
        </p>
        <div className="work-body accent-on">
          <AppStack />
          <ProjectPicker
            items={featured.map(({ id, slug, title, description, url, display_url, cover_image_url, preview_video_url, published: pub }) =>
              ({ id, slug, title, description, url, display_url, cover_image_url, preview_video_url, published: pub }))}
          />
        </div>

        {stats.length > 0 && (
          <ul className="stats" aria-label="By the numbers">
            {stats.map((s, i) => (
              <li key={s.id} data-rv style={{ '--d': `${i * 90}ms` }}>
                <b><CountUp value={s.value} /></b>
                <span>{s.label}</span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <Contact profile={profile} socials={socials} tech={tech} />
    </main>
  );
}
