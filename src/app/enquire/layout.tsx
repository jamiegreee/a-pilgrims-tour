import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Enquire — A Pilgrim's Tour",
  description: 'Tell us which British pilgrimage you have in mind, when you would like to walk and how much you would like us to arrange.',
  alternates: { canonical: '/enquire' },
};

export default function EnquireLayout({ children }: { children: React.ReactNode }) {
  return children;
}
