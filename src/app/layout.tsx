import type {Metadata} from "next";
import {Geist, Geist_Mono} from "next/font/google";
import "./globals.css";
import Footer from "@/components/layout/fixed/footer";
import SoftBackdrop from "@/components/layout/fixed/soft-backdrop";
import LenisScroll from "@/components/layout/fixed/lenis-scroll";
import Header from "@/components/layout/fixed/header";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: "Qozz Bank",
    description: "The future of banks",
};

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
        <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <SoftBackdrop/>
        <LenisScroll/>
        {children}
        </body>
        </html>
    );
}
