import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { cn } from "@/lib/utils";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { SupportWidget } from "@/features/support/components/support-widget";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Umay | Öğrenci Kariyer ve Gelişim Platformu",
  description: "Stajlar, yarışmalar, hibeler ve etkinlikler tek bir yerde. Geleceğini Umay ile tasarla.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className="h-full" suppressHydrationWarning>
      <body className={cn(inter.className, "min-h-screen flex flex-col bg-background text-foreground antialiased")}>
        {/* ThemeProvider ile sarmaladık */}
        <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
          <Navbar />
          <main className="flex-1 container mx-auto px-4 py-8">
            {children}
          </main>
          <Footer />
          <SupportWidget />
        </ThemeProvider>
      </body>
    </html>
  );
}