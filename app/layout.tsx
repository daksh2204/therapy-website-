import type { Metadata, Viewport } from "next";
import { Cormorant, Inter } from 'next/font/google';
import Script from 'next/script';
import "./globals.css";

const cormorant = Cormorant({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Dr. Maya Reynolds, PsyD - Anxiety & Trauma Therapy in Santa Monica",
  description: "Licensed clinical psychologist offering compassionate, evidence-based therapy for adults dealing with anxiety, trauma, and burnout in Santa Monica, California.",
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1.0,
  minimumScale: 1.0,
  maximumScale: 1.0,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body className={inter.className}>
        {children}
        <Script id="prevent-zoom" strategy="afterInteractive">
          {`
            // Prevent pinch zoom
            document.addEventListener('wheel', function(e) {
              if (e.ctrlKey) {
                e.preventDefault();
              }
            }, { passive: false });
            
            // Prevent touchpad gestures
            document.addEventListener('gesturestart', function(e) {
              e.preventDefault();
            }, { passive: false });
            
            document.addEventListener('gesturechange', function(e) {
              e.preventDefault();
            }, { passive: false });
            
            document.addEventListener('gestureend', function(e) {
              e.preventDefault();
            }, { passive: false });
          `}
        </Script>
      </body>
    </html>
  );
}
