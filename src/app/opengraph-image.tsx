import { ogImage, ogSize } from '@/lib/og-image';

export const alt = 'A Pilgrim’s Tour: pilgrimages in Britain';
export const size = ogSize;
export const contentType = 'image/png';

export default function Image() {
  return ogImage({ eyebrow: 'A Pilgrim’s Tour', title: 'The path is ancient. The journey is yours.', detail: 'Pilgrimages in Britain' });
}
