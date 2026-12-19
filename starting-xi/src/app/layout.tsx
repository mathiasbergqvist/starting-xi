import type { Metadata } from 'next';
import '../styles/global.css';

export const metadata: Metadata = {
  title: 'Starting XI — The Lineup Quiz',
  description:
    'Know the club. Name the lineup, manager and home ground in a football quiz with three mistakes between you and a perfect round.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
