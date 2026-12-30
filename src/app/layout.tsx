import type { Metadata, Viewport } from 'next';
import {
  Baloo_2,
  Baloo_Da_2,
  Cinzel,
  Cormorant_Garamond,
  DM_Sans,
  Fraunces,
  Hind_Siliguri,
  Instrument_Serif,
  Inter,
  Lora,
  Noto_Sans_Devanagari,
  Noto_Serif_Bengali,
  Noto_Serif_Devanagari,
  Plus_Jakarta_Sans,
} from 'next/font/google';
import './globals.css';
import { CartProvider } from '@/components/shop/CartContext';
import { CartDrawer } from '@/components/shop/CartDrawer';
import { PageMotionBar } from '@/components/ui/PageMotionBar';

// English Display & Body Font Pairings (variable fonts omit weight for optimal single-file bundling)
const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  variable: '--font-cormorant',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
});

const cinzel = Cinzel({
  subsets: ['latin'],
  variable: '--font-cinzel',
  display: 'swap',
});

const lora = Lora({
  subsets: ['latin'],
  variable: '--font-lora',
  display: 'swap',
});

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-instrument-serif',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
});

// Hindi (Devanagari)
const notoSerifDev = Noto_Serif_Devanagari({
  subsets: ['devanagari'],
  variable: '--font-noto-serif-dev',
  display: 'swap',
});

const notoSansDev = Noto_Sans_Devanagari({
  subsets: ['devanagari'],
  variable: '--font-noto-sans-dev',
  display: 'swap',
});

const baloo2 = Baloo_2({
  subsets: ['devanagari'],
  variable: '--font-baloo-2',
  display: 'swap',
});

// Bengali
const notoSerifBn = Noto_Serif_Bengali({
  subsets: ['bengali'],
  variable: '--font-noto-serif-bn',
  display: 'swap',
});

const hindSiliguri = Hind_Siliguri({
  subsets: ['bengali'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-hind-siliguri',
  display: 'swap',
});

const balooDa2 = Baloo_Da_2({
  subsets: ['bengali'],
  variable: '--font-baloo-da-2',
  display: 'swap',
});

const fontVariables = [
  cormorant.variable,
  jakarta.variable,
  cinzel.variable,
  lora.variable,
  instrumentSerif.variable,
  inter.variable,
  fraunces.variable,
  dmSans.variable,
  notoSerifDev.variable,
  notoSansDev.variable,
  baloo2.variable,
  notoSerifBn.variable,
  hindSiliguri.variable,
  balooDa2.variable,
].join(' ');

export const metadata: Metadata = {
  title: {
    default: 'AuraInvite — Multi-Theme Digital Invitations',
    template: '%s | AuraInvite',
  },
  description:
    'Responsive, high-contrast digital invitations for multi-day weddings, milestones, festive gatherings, and corporate galas in English, Hindi, and Bengali.',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0E1E3A',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={fontVariables} suppressHydrationWarning>
      <body className="min-h-screen antialiased overflow-x-clip bg-[#FAF8F4] text-[#152238] selection:bg-[#D4A64B]/25">
        <CartProvider>
          <PageMotionBar />
          {children}
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
