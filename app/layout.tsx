// src/app/layout.tsx
import { Noto_Serif_JP } from 'next/font/google';
import './globals.css';

const notoSerifJp = Noto_Serif_JP({
  subsets: ['latin'],
  weight: ['400', '700'],
  display: 'swap',
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body className={notoSerifJp.className}>{children}</body>
    </html>
  );
}