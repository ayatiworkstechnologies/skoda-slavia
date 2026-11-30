import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';

const skodaNext = localFont({
  src: [
    { path: './fonts/SKODANext-Light.woff2', weight: '300', style: 'normal' },
    { path: './fonts/SKODANext-Regular.woff2', weight: '400', style: 'normal' },
    { path: './fonts/SKODANext-Bold.woff2', weight: '700', style: 'normal' },
    { path: './fonts/SKODANext-Black.woff2', weight: '900', style: 'normal' },
  ],
  display: 'swap',
  variable: '--font-skoda-next',
});

export const metadata: Metadata = {
  title: 'Škoda Slavia in Raipur: Book Your Test Drive Today',
  description: 'Explore the Škoda Slavia design, performance and features.',
  icons: {
    icon: { url: '/images/skoda-fav.png', type: 'image/png', sizes: '300x300' },
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={skodaNext.variable}><body>{children}</body></html>;
}
