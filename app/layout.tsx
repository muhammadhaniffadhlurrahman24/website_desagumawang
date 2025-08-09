import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Desa Gumawang",
  description: "Website Profile Desa Gumawang",
  icons: {
    icon: [
      { url: "/images/logo/logobatang.png", sizes: "32x32", type: "image/png" },
      { url: "/images/logo/logobatang.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: "/images/logo/logobatang.png",
    apple: "/images/logo/logobatang.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
