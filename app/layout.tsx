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
                  className="text-[15px] text-muted transition-colors hover:text-ink"
                >
                  Sally Chen
                </Link>
                <ThemeToggle />
              </div>
              <Navigation className="pb-4 md:hidden" />
            </div>
          </header>
          <div className="group/page mx-auto grid w-full max-w-[1400px] grid-cols-1 px-5 pt-10 md:grid-cols-[150px_minmax(0,1fr)] md:gap-x-12 md:px-8 md:pt-20 lg:grid-cols-[220px_minmax(0,1fr)]">
            <Navigation className="hidden md:sticky md:top-40 md:block md:self-start md:group-has-[[data-reading]]/page:hidden" />
            <main className="min-w-0 pb-24 md:group-has-[[data-reading]]/page:col-span-full">
              {children}
            </main>
          </div>
          <CursorLabel />
        </ThemeProvider>
      </body>
    </html>
  );
}
