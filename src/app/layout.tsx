import { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';

const description =
  'Tarun Sankar, computer engineering student at UT Dallas. Network automation, embedded C, and full-stack projects.';

export const metadata: Metadata = {
  metadataBase: new URL('https://tarunls.com'),
  title: 'Tarun Sankar',
  description,
  openGraph: {
    title: 'Tarun Sankar',
    description,
    url: 'https://tarunls.com',
    siteName: 'Tarun Sankar',
    images: [{ url: '/cover.jpg', alt: 'The back of a playing card with a chess rook in a ring' }],
    locale: 'en_US',
    type: 'website',
  },
  twitter: { card: 'summary_large_image', title: 'Tarun Sankar', description, images: ['/cover.jpg'] },
};

const cinzel = localFont({ src: '../fonts/cinzel.woff2', weight: '400 900', variable: '--font-cinzel' });
const besley = localFont({ src: '../fonts/besley.woff2', weight: '400 900', variable: '--font-besley' });
const franklin = localFont({ src: '../fonts/libre-franklin.woff2', weight: '100 900', variable: '--font-franklin' });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cinzel.variable} ${besley.variable} ${franklin.variable}`}>
      <body>{children}</body>
    </html>
  );
}
