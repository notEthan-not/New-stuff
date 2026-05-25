import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Deimos — AI SDK Chat App',
  description: 'Next.js app using AI SDK',
  icons: {
    icon: '/deimos-favicon.png',
    shortcut: '/deimos-favicon.png',
    apple: '/deimos-avatar.png'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
