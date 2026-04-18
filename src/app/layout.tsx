import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";
import Navbar from "@/components/layout/Navbar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Expense Tracker SaaS",
  description: "Track your expenses and manage your budget efficiently.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-slate-900 text-slate-100 min-h-screen flex flex-col`}>
        <Providers>
          <Navbar />
          <main className="flex-grow container mx-auto px-4 py-8 max-w-6xl">
            {children}
          </main>
        </Providers>
      </body>
    </html>
  );
}
