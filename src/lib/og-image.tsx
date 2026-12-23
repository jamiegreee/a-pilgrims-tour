import { ImageResponse } from 'next/og';

export const ogSize = { width: 1200, height: 630 };

/** The card shown when a page is shared: a small line, a large title and a line of detail. */
export function ogImage({ eyebrow, title, detail }: { eyebrow: string; title: string; detail: string }) {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 80, background: '#2B3340', color: '#F5F0EB' }}>
        <div style={{ display: 'flex', fontSize: 32, color: '#D9C7A8' }}>{eyebrow}</div>
        <div style={{ display: 'flex', fontSize: 84, lineHeight: 1.1 }}>{title}</div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 32 }}>
          <span>{detail}</span>
          <span style={{ color: '#D9C7A8' }}>apilgrimstour.com</span>
        </div>
      </div>
    ),
    ogSize,
  );
}
