import { Outfit, Space_Grotesk, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
  weight: ['500', '600', '700'],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://rafifmtt.my'),
  title: 'Rafif Fadli | IT Security & Risk Specialist',
  description:
    'Portfolio of Rafif Fadli, IT Security and Risk Specialist, Network and Cybersecurity Engineer based in Kuala Lumpur, Malaysia.',
  openGraph: {
    title: 'Rafif Fadli | IT Security & Risk Specialist',
    description:
      'Enterprise threat intelligence, CVE analytics, multi-vendor wireless architecture, and payment risk governance.',
    type: 'website',
    images: ['/favicon.png'],
  },
  icons: {
    icon: [
      { url: '/favicon.ico?v=5' },
      { url: '/favicon-32x32.png?v=5', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16x16.png?v=5', sizes: '16x16', type: 'image/png' },
      { url: '/favicon.png?v=5', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png?v=5', sizes: '180x180' }],
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark scroll-smooth" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var s=localStorage.getItem('rafif-theme');if(s==='light'){document.documentElement.classList.remove('dark')}else{document.documentElement.classList.add('dark')}}catch(e){}})()`,
          }}
        />
      </head>
      <body
        className={`${outfit.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} bg-zinc-950 text-zinc-100 selection:bg-teal-500/30 selection:text-teal-200 overflow-x-hidden antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
