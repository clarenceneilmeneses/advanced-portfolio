import { ImageResponse } from 'next/og';
import { getPortfolioData } from '@/lib/publicData';
import { LOGO_PATH } from '@/components/Logo';

// Social-share card (Open Graph / Twitter) generated from live CMS content.
// Edge runtime: the Node build of next/og breaks on Windows paths with spaces.
export const runtime = 'edge';
export const alt = 'Portfolio';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OgImage() {
  const { profile } = await getPortfolioData();
  const name = profile?.name || 'Portfolio';
  const headline = (profile?.headline || '').split('\\').map((s) => s.trim()).filter(Boolean).join('  ·  ');
  // Only an absolute URL can be fetched while the card is drawn.
  const photo = profile?.avatar_url && /^https?:\/\//.test(profile.avatar_url) ? profile.avatar_url : null;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '80px',
          background: 'linear-gradient(135deg, #09090b 0%, #18181b 60%, #27272a 100%)',
          color: '#fafafa',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', maxWidth: photo ? 700 : 1040 }}>
          <svg width="97" height="80" viewBox="0 0 885 730" style={{ marginBottom: 44 }}>
            <path fillRule="evenodd" fill="#fafafa" d={LOGO_PATH} />
          </svg>
          <div style={{ display: 'flex', fontSize: 76, fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 1.05 }}>{name}</div>
          {headline && (
            <div style={{ display: 'flex', fontSize: 32, color: '#a1a1aa', marginTop: 24 }}>{headline}</div>
          )}
          {profile?.location && (
            <div style={{ display: 'flex', fontSize: 24, color: '#71717a', marginTop: 40 }}>{profile.location}</div>
          )}
        </div>
        {photo && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={photo} width={340} height={340} alt="" style={{ borderRadius: 32, objectFit: 'cover' }} />
        )}
      </div>
    ),
    size
  );
}
