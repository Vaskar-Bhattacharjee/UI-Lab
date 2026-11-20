import type { Metadata } from "next";
import "./globals.css";
import { Inter } from "next/font/google";
import { Navbar } from "./Components/ui/navbar";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "UI Lab",
  description: "Exploring the design and code behind beautiful websites.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <div
          aria-hidden
          className="pointer-events-none fixed inset-0 z-0 flex justify-center"
        >
          <div className="h-full w-full max-w-[82rem] px-4 border-x-2 border-dashed border-white/15 mask-t-from-90% mask-b-from-90%" />
        </div>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
