import portrait from '../emmanuel-josh-velo.png';
import { identity } from '@/lib/portfolio-data';
import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import './globals.css';
import { analyticsEnabled, gaMeasurementId } from '@/lib/analytics';
import { siteUrl } from '@/lib/site-url';

const configuredBasePath = process.env.NEXT_PUBLIC_BASE_PATH?.replace(/\/$/, '') ?? '';
const publicAsset = (path: string) => `${configuredBasePath}${path}`;

const title = 'Emmanuel Josh Velo | Web Developer & Software Engineer';
const description = 'Portfolio of Emmanuel Josh Velo, a Web Developer and Software Engineer in the Philippines building responsive websites, business systems, and practical digital products.';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: 'Emmanuel Josh Velo Portfolio',
  authors: [{ name: 'Emmanuel Josh Velo', url: siteUrl }],
  creator: 'Emmanuel Josh Velo',
  keywords: ['Emmanuel Josh Velo', 'Web Developer', 'Software Engineer', 'React Developer', 'Laravel Developer', 'Philippines'],
  alternates: { canonical: siteUrl },
  openGraph: {
    type: 'website',
    locale: 'en_PH',
    url: siteUrl,
    siteName: 'Emmanuel Josh Velo Portfolio',
    title,
    description,
    images: [{ url: `${siteUrl}/og.png`, width: 1200, height: 630, alt: 'Emmanuel Josh Velo — Web Developer and Software Engineer' }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [`${siteUrl}/og.png`],
  },
  icons: {
    icon: [{ url: publicAsset('/favicon.svg'), type: 'image/svg+xml' }],
    shortcut: publicAsset('/favicon.ico'),
    apple: publicAsset('/apple-touch-icon.png'),
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#ffffff',
  colorScheme: 'light',
};

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: identity.name,
  url: siteUrl,
  image: new URL(portrait.src, siteUrl).href,
  jobTitle: identity.role,
  email: 'mailto:veloemmanueljosh15@gmail.com',
  address: { '@type': 'PostalAddress', addressCountry: 'PH' },
  sameAs: [identity.github, identity.linkedin, identity.facebook, identity.instagram].filter(Boolean),
  knowsAbout: ['Web development', 'Software engineering', 'Responsive design', 'React', 'TypeScript', 'Laravel', 'PHP', 'MySQL', 'Next.js', 'PostgreSQL', 'Tailwind CSS', 'AI-assisted development'],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* oxlint-disable-next-line nextjs/no-page-custom-font -- this is the root layout, so every route gets the font */}
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,400..900&display=swap" />
      </head>
      <body>
        {children}
        {analyticsEnabled && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaMeasurementId}`} strategy="afterInteractive" />
            <Script id="google-analytics" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${gaMeasurementId}');`}
            </Script>
          </>
        )}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema).replace(/</g, '\\u003c') }}
        />
      </body>
    </html>
  );
}
