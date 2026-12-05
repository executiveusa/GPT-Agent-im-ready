'use client';

import { useEffect, useRef } from 'react';
import { Inter, Newsreader } from 'next/font/google';
import { HOME_HTML } from './home-markup';
import { initHomeMotion } from './home-motion';
import './home.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const newsreader = Newsreader({
  subsets: ['latin'],
  adjustFontFallback: false,
  variable: '--font-newsreader',
  style: ['normal', 'italic'],
  display: 'swap',
});

export default function HomePage() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (ref.current) initHomeMotion(ref.current);
  }, []);

  return (
    <div
      ref={ref}
      className={`ir-home ${inter.variable} ${newsreader.variable}`}
      dangerouslySetInnerHTML={{ __html: HOME_HTML }}
    />
  );
}
