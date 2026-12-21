import type { Metadata } from "next";
import "./globals.css";
import { Inter } from "next/font/google";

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
            <body className="min-h-full flex flex-col items-center justify-center overflow-x-clip bg-background text-foreground">

                <div
                    aria-hidden="true"
                    className="pointer-events-none fixed inset-0 z-0 flex justify-center"
                >
                    <div className="h-full w-full max-w-[82rem] border-x border-dashed border-black/10 px-1" />
                </div>

                {children}

            </body>
        </html>
    );
}