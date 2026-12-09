import { getPortfolioData } from '@/lib/publicData';
import { accentStyle, mergeLayout, renderSection } from '@/components/portfolioSections';
import BentoGrid from '@/components/BentoGrid';
import PhoneChrome from '@/components/PhoneChrome';
import Logo from '@/components/Logo';
import Link from 'next/link';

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

  // Support both new bento format (array) and old section_config format (object)
  const layout = mergeLayout(profile.section_config);

  const visibleItems = layout
    .filter((s) => s.visible !== false)
    .sort((a, b) => a.y - b.y || a.x - b.x);

  const accent = accentStyle(profile.accent_color);

  const cells = visibleItems
    .map((s) => ({ i: s.i, x: s.x, w: s.w, h: s.h, node: renderSection(s.i, data) }))
    .filter((it) => it.node);

  return (
    // Room below for the floating tab bar (every size); above for the phone's top bar.
    <main className={`wallpaper max-w-5xl mx-auto px-4 pt-16 pb-28 sm:pt-8 sm:pb-32${accent ? ' accent-on' : ''}`} style={accent || undefined}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <PhoneChrome profile={profile} socials={socials} sections={cells.map((c) => c.i)} />

      <BentoGrid items={cells} />

      <footer className="text-center text-sm text-zinc-500 mt-10 pb-4">
        <Logo className="w-9 h-auto mx-auto mb-3 text-zinc-900 dark:text-zinc-100" />
        <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
        <p className="text-xs text-zinc-400 dark:text-zinc-600 mt-1.5">
          Design inspired by{' '}
          <a href="https://bryllim.com" target="_blank" rel="noreferrer" className="underline underline-offset-2 hover:text-zinc-600 dark:hover:text-zinc-400">
            bryllim.com
          </a>
        </p>
      </footer>
    </main>
  );
}
