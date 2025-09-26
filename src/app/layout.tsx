import Header from '@/components/Header';
import Footer from '@/components/Footer';
import './globals.css';
import Script from "next/script";

export const metadata = {
  title: 'hello',
  description: 'welcomsitle'
};

import { ReactNode } from 'react';

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang='en'>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <Script src="/js/main.js" strategy="lazyOnload" />
      </body>
    </html>
  );
}