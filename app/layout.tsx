import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { Sprout } from "lucide-react";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Salinity Risk Assessment Tool",
  description: "Assess soil salinity risk and get personalized gardening recommendations.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
              <div className="flex items-center">
                <Link href="/" className="flex items-center gap-2 text-green-800 hover:text-green-600 transition-colors">
                  <Sprout className="w-6 h-6" />
                  <span className="font-bold text-lg tracking-tight">SalinityGuard</span>
                </Link>
              </div>
              <div className="hidden md:flex items-center space-x-8">
                <Link href="/calculator" className="text-gray-600 hover:text-green-700 font-medium transition-colors">
                  Calculator
                </Link>
                <Link href="/diagnostic" className="text-gray-600 hover:text-green-700 font-medium transition-colors">
                  Diagnostic
                </Link>
                <Link href="/education" className="text-gray-600 hover:text-green-700 font-medium transition-colors">
                  Research
                </Link>
              </div>
            </div>
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}
