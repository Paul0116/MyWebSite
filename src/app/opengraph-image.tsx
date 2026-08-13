import { ImageResponse } from 'next/og';

export const alt = 'Paul Christian Argao — Software Engineering Manager';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '72px 88px',
          background: '#080d14',
          color: '#e8fbff',
          fontFamily: 'monospace',
          position: 'relative',
        }}
      >
        <div style={{ display: 'flex', color: '#00f0ff', fontSize: 24, marginBottom: 32 }}>
          &gt; INITIALIZING_USER_PROFILE
        </div>
        <div style={{ display: 'flex', fontSize: 74, fontWeight: 800, letterSpacing: '-4px', lineHeight: 1.05 }}>
          PAUL CHRISTIAN
        </div>
        <div style={{ display: 'flex', color: '#00f0ff', fontSize: 90, fontWeight: 800, letterSpacing: '-5px', lineHeight: 1.05 }}>
          ARGAO
        </div>
        <div style={{ display: 'flex', fontSize: 25, color: '#9cb0bd', marginTop: 38 }}>
          SOFTWARE ENGINEERING MANAGER · ENTERPRISE ARCHITECTURE
        </div>
        <div style={{ display: 'flex', position: 'absolute', bottom: 48, right: 64, color: '#00f0ff', fontSize: 20 }}>
          paulargao.omnexaph.com
        </div>
      </div>
    ),
    size,
  );
}
