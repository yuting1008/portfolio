import type { Metadata } from "next";
import { Funnel_Display, Funnel_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import Link from "next/link";
import CursorLabel from "@/components/cursor-label";
import Navigation from "@/components/navigation";
import { ThemeToggle } from "@/components/theme-toggle";

const funnelDisplay = Funnel_Display({
  variable: "--font-funnel-display",
  subsets: ["latin"],
});

const funnelSans = Funnel_Sans({
  variable: "--font-funnel-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sally Chen",
  description:
    "Sally Chen, EECS at UC Berkeley. AI agents, RAG systems and the interfaces around them.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${funnelDisplay.variable} ${funnelSans.variable}`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <header className="sticky top-0 z-40 bg-paper/70 backdrop-blur-md backdrop-saturate-150">
            <div className="mx-auto w-full max-w-[1400px] px-5 md:px-8">
              <div className="flex items-center justify-between py-5 md:py-6">
                <Link
                  href="/"
                  aria-label="Sally Chen, home"
                  className="grain relative flex size-8 items-center justify-center overflow-hidden rounded-full bg-[linear-gradient(135deg,#5fd0c0_0%,#3352d6_55%,#8a5cf0_100%)] font-display text-[12px] text-white transition-[filter] hover:brightness-110"
                >
                  <span className="relative z-10">SC</span>
                </Link>
                <ThemeToggle />
              </div>
              <Navigation className="pb-4 md:hidden" />
            </div>
          </header>
          <div className="mx-auto grid w-full max-w-[1400px] grid-cols-1 px-5 pt-10 md:grid-cols-[150px_minmax(0,1fr)] md:gap-x-12 md:px-8 md:pt-20 lg:grid-cols-[220px_minmax(0,1fr)]">
            <Navigation className="hidden md:sticky md:top-40 md:block md:self-start" />
            <main className="min-w-0 pb-24">{children}</main>
          </div>
          <CursorLabel />
        </ThemeProvider>
      </body>
    </html>
  );
}
