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
          <div className="mx-auto grid w-full max-w-[1400px] grid-cols-1 px-5 md:grid-cols-[150px_minmax(0,1fr)] md:gap-x-12 md:px-8 lg:grid-cols-[220px_minmax(0,1fr)]">
            <header className="col-span-full flex items-center justify-between pt-6 pb-8 md:pt-8 md:pb-24">
              <Link
                href="/"
                className="text-[15px] text-muted transition-colors hover:text-ink"
              >
                Sally Chen
              </Link>
              <ThemeToggle />
            </header>
            <Navigation />
            <main className="min-w-0 pb-24">{children}</main>
          </div>
          <CursorLabel />
        </ThemeProvider>
      </body>
    </html>
  );
}
