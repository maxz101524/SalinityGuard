import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { Sprout } from "lucide-react";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });

export const metadata: Metadata = {
  title: "SalinityGuard - Garden Health",
  description: "Assess soil salinity risk and get personalized gardening recommendations.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${playfair.variable} antialiased`}>
        <nav className="fixed top-0 w-full z-50 backdrop-blur-md bg-white/70 border-b border-green-100/50 transition-all duration-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-20">
              <div className="flex items-center">
                <Link href="/" className="flex items-center gap-3 group">
                  <div className="bg-primary/10 p-2 rounded-full group-hover:bg-primary/20 transition-colors">
                    <Sprout className="w-6 h-6 text-primary" />
                  </div>
                  <span className="font-serif font-bold text-xl tracking-tight text-primary">SalinityGuard</span>
                </Link>
              </div>
              <div className="hidden md:flex items-center space-x-8">
                <Link href="/calculator" className="text-sm font-medium text-gray-600 hover:text-primary transition-colors tracking-wide uppercase">
                  Calculator
                </Link>
                <Link href="/diagnostic" className="text-sm font-medium text-gray-600 hover:text-primary transition-colors tracking-wide uppercase">
                  Symptom Checker
                </Link>
                <Link href="/education" className="text-sm font-medium text-gray-600 hover:text-primary transition-colors tracking-wide uppercase">
                  Research
                </Link>
              </div>
            </div>
          </div>
        </nav>
        <div className="pt-20">
          {children}
        </div>
      </body>
    </html>
  );
}
