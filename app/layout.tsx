import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import 'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css';
import './globals.css';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { profile } from '@/content/profile';

const title = `${profile.name} | ${profile.title}`;
const description = profile.intro.replaceAll('\n\n', ' ');

export const metadata: Metadata = {
  metadataBase: new URL('https://qordjs.github.io'),
  title,
  description,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'ko_KR',
    url: '/',
    siteName: title,
    title,
    description,
  },
  twitter: { card: 'summary_large_image' },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ko" data-scroll-behavior="smooth">
      <body className="bg-white font-sans text-base leading-relaxed text-body antialiased">
        <a
          href="#main"
          className="sr-only z-30 bg-white px-3 py-2 focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
        >
          본문으로 이동
        </a>
        <SiteHeader />
        <main id="main" className="mx-auto max-w-[1104px] px-6">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
