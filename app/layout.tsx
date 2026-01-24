import type { Metadata, Viewport } from "next";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import { ThemeProvider } from "@/components/providers";

import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://agentsdk.dev"),
  title: {
    default: "AgentSDK - A Rust SDK for AI Agents | Recursive Labs",
    template: "%s | AgentSDK",
  },
  description:
    "Type-safe, async-first primitives for building production AI agents. Orchestrate models, define tools, and manage state with zero runtime overhead.",
  keywords: [
    "Rust",
    "AI Agents",
    "SDK",
    "LLM",
    "Claude",
    "GPT",
    "Machine Learning",
    "Async",
    "Type-safe",
  ],
  authors: [{ name: "Recursive Labs" }],
  creator: "Recursive Labs",
  publisher: "Recursive Labs",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://agentsdk.dev",
    siteName: "AgentSDK",
    title: "AgentSDK - A Rust SDK for AI Agents",
    description:
      "Type-safe, async-first primitives for building production AI agents. Orchestrate models, define tools, and manage state with zero runtime overhead.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "AgentSDK - A Rust SDK for AI Agents",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AgentSDK - A Rust SDK for AI Agents",
    description:
      "Type-safe, async-first primitives for building production AI agents.",
    images: ["/og-image.png"],
    creator: "@recursivelabs",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#e8e0d5" },
    { media: "(prefers-color-scheme: dark)", color: "#1a1815" },
  ],
  width: "device-width",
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
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-background font-sans text-foreground">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
