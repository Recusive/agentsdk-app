import type { Metadata, Viewport } from 'next';
import { GeistMono } from 'geist/font/mono';
import { GeistSans } from 'geist/font/sans';
import { ThemeProvider } from '@/app/_shared/theme';

import './globals.css';

/**
 * JSON-LD structured data for Organization and WebSite.
 * Helps search engines understand the site and display rich results.
 */
const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://www.agentsdk.build/#organization',
      name: 'Recursive Labs',
      url: 'https://recursive.ac/',
      logo: {
        '@type': 'ImageObject',
        url: 'https://www.agentsdk.build/android-chrome-512x512.png',
        width: 512,
        height: 512,
      },
      sameAs: [
        'https://github.com/Recusive/agentsdk',
        'https://twitter.com/recursivelabs',
        'https://discord.gg/recursive-labs',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://www.agentsdk.build/#website',
      url: 'https://www.agentsdk.build',
      name: 'Agents SDK',
      description: 'Type-safe, async-first primitives for building production AI agents in Rust.',
      publisher: {
        '@id': 'https://www.agentsdk.build/#organization',
      },
      inLanguage: 'en-US',
    },
    {
      '@type': 'SoftwareApplication',
      '@id': 'https://www.agentsdk.build/#software',
      name: 'Agents SDK',
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'Cross-platform',
      programmingLanguage: 'Rust',
      description:
        'Type-safe, async-first primitives for building production AI agents. Orchestrate models, define tools, and manage state with zero runtime overhead.',
      url: 'https://www.agentsdk.build',
      downloadUrl: 'https://crates.io/crates/agents-sdk',
      softwareVersion: '0.1',
      author: {
        '@id': 'https://www.agentsdk.build/#organization',
      },
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL('https://www.agentsdk.build'),
  title: {
    default: 'Agents SDK',
    template: '%s | Agents SDK',
  },
  description:
    'Type-safe, async-first primitives for building production AI agents. Orchestrate models, define tools, and manage state with zero runtime overhead.',
  keywords: [
    'Rust',
    'AI Agents',
    'SDK',
    'LLM',
    'Claude',
    'GPT',
    'Machine Learning',
    'Async',
    'Type-safe',
  ],
  authors: [{ name: 'Recursive Labs' }],
  creator: 'Recursive Labs',
  publisher: 'Recursive Labs',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.agentsdk.build',
    siteName: 'Agents SDK',
    title: 'Agents SDK - A Rust SDK for AI Agents',
    description:
      'Type-safe, async-first primitives for building production AI agents. Orchestrate models, define tools, and manage state with zero runtime overhead.',
    images: [
      {
        url: '/og-preview.png',
        width: 1200,
        height: 630,
        alt: 'AgentSDK - A Rust SDK for AI Agents',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Agents SDK - A Rust SDK for AI Agents',
    description: 'Type-safe, async-first primitives for building production AI agents.',
    images: ['/og-preview.png'],
    creator: '@recursivelabs',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#e8e0d5' },
    { media: '(prefers-color-scheme: dark)', color: '#1a1815' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps): React.JSX.Element {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="min-h-screen bg-background font-sans text-foreground">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
