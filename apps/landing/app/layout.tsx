import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Dr Notely — Your Academic World. Intelligently Organised.',
  description:
    'An AI-powered academic companion for organising courses, lectures, revision, and contribution.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
