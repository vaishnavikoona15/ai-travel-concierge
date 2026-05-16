import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'WandrAI — AI Trip Concierge',
  description: 'Intelligent, budget-aware travel planning powered by AI agents.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body style={{ margin: 0, padding: 0, background: '#0a0a28' }}>{children}</body>
    </html>
  );
}