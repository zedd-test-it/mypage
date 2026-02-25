import type { Metadata } from 'next';
import { Inter, Geist_Mono } from 'next/font/google';
import './globals.css';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Kim Junho | Frontend Developer',
  description:
    '기업 대상 프론트엔드 개발자 포트폴리오. React, Next.js, TypeScript 전문 개발자 김준호입니다.',
  keywords: ['Frontend Developer', 'React', 'Next.js', 'TypeScript', 'Portfolio'],
  authors: [{ name: 'Kim Junho' }],
  openGraph: {
    title: 'Kim Junho | Frontend Developer',
    description: 'React · Next.js · TypeScript 전문 프론트엔드 개발자 포트폴리오',
    type: 'website',
    locale: 'ko_KR',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kim Junho | Frontend Developer',
    description: 'React · Next.js · TypeScript 전문 프론트엔드 개발자 포트폴리오',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" className="dark" suppressHydrationWarning>
      <body className={`${inter.variable} ${geistMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
