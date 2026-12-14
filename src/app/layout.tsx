import type { Metadata } from "next";
import { asset } from "@/lib/asset";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://predddev.github.io"),
  title: "PREDDDEV | Open source developer tools built to hunt",
  description:
    "Focused Flutter packages, structured web scrapers, and resumable downloaders for developers who prefer shipping products over rebuilding boilerplate.",
  keywords: [
    "PREDDDEV",
    "predd3d",
    "Flutter packages",
    "Dart procedural animation",
    "developer tools",
    "web scrapers",
    "resumable downloaders",
  ],
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [{ url: asset("/PREDDDEV_circle.png"), type: "image/png" }],
    apple: [{ url: asset("/PREDDDEV_circle.png"), type: "image/png" }],
    shortcut: [asset("/PREDDDEV_circle.png")],
  },
  openGraph: {
    title: "PREDDDEV | Open source developer tools built to hunt",
    description:
      "Focused Flutter packages, structured web scrapers, and resumable downloaders built for real engineering speed.",
    type: "website",
    images: [
      {
        url: asset("/PREDDDEV_enhanced.png"),
        width: 3200,
        height: 2400,
        alt: "PREDDDEV emblem and developer tools banner",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PREDDDEV | Open source developer tools built to hunt",
    description:
      "Focused Flutter packages, structured web scrapers, and resumable downloaders built for real engineering speed.",
    images: [asset("/PREDDDEV_enhanced.png")],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="bg-[#000000] text-[#FFFFFF] font-sans antialiased selection:bg-[#D91F27] selection:text-[#FFFFFF]">
        {children}
      </body>
    </html>
  );
}
