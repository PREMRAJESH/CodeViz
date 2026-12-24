import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { AppStoreProvider } from "@/lib/store";

const geist = Geist({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-geist",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "CodeViz — Narrated Algorithm & Data Structure Lessons",
  description:
    "Deterministic, step-by-step DSA lessons synchronized with immutable snapshots, smooth element motion, highlighted code, counters, and voice narration across Striver's A2Z sheet.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const THEME_INIT_SCRIPT = `(function(){try{var raw=localStorage.getItem('codeviz:state:v1');var dark=true;if(raw){var p=JSON.parse(raw);if(p&&p.settings&&p.settings.theme==='light'){dark=false;}}document.documentElement.classList.toggle('dark',dark);}catch(e){document.documentElement.classList.add('dark');}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${geist.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="font-sans antialiased bg-canvas text-ink">
        <AppStoreProvider>
          <ErrorBoundary>{children}</ErrorBoundary>
        </AppStoreProvider>
      </body>
    </html>
  );
}
