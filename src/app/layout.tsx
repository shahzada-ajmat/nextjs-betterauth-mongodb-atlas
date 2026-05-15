import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navigation from "../components/navigation";
import Logout from "../components/logout";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Billin.in",
  description: "Modern Inventory Management",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#fafaf9]">
        <header className="sticky top-0 z-50 w-full bg-[#fafaf9]/80 backdrop-blur-md border-b border-[#e2e8e2]/60">
            <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-5">
                <Navigation />
                <Logout />
            </div>
        </header>
        
        <main className="flex-1">
            {children}
        </main>
      </body>
    </html>
  );
}