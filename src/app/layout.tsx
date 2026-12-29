import { Plus_Jakarta_Sans } from 'next/font/google';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
const font = Plus_Jakarta_Sans({ subsets: ['latin'] });
export const metadata: Metadata = { title: 'KidsPass. Ett medlemskap för hela familjen' };
export default function Layout({ children }: { children: ReactNode }) {
  return <html lang="sv"><body className={font.className}>{children}</body></html>;
}
