import { ImageResponse } from 'next/og';
import { LOGO_PATH } from '@/components/Logo';

// iPhone home-screen icon: the monogram on white.
export const runtime = 'edge';
export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#ffffff' }}>
        <svg width="128" height="106" viewBox="0 0 885 730">
          <path fillRule="evenodd" fill="#1b1818" d={LOGO_PATH} />
        </svg>
      </div>
    ),
    size
  );
}
