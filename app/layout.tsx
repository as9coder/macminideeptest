import type { Metadata } from 'next';
import './globals.css';
import { CartProvider } from '@/context/CartContext';

export const metadata: Metadata = {
  title: 'Mac mini — M5 / M5 Pro — Apple',
  description: 'The all-new Mac mini. Supercharged by M5 and M5 Pro chips. Tiny. Powerful. Unstoppable.',
  openGraph: {
    title: 'Mac mini — M5 / M5 Pro',
    description: 'The all-new Mac mini. Supercharged by M5 and M5 Pro chips.',
    images: ['/og.jpg'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div className="scanlines" />
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  );
}