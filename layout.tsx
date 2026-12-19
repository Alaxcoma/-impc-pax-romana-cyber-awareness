import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Cybersecurity Awareness | IMPC PAX ROMANA',
  description: 'A practical guide to recognising online scams, mobile money fraud, WhatsApp impersonation and protecting your digital identity.',
  keywords: ['cybersecurity awareness', 'Ghana', 'phishing', 'mobile money fraud', 'password security', 'IMPC PAX ROMANA'],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
