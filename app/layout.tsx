import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SnapBooth — Capture Moments, Instantly",
  description: "A theatrical web-based photo booth. Take, filter, and download stunning photos in seconds.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900;1,700;1,900&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen text-[#111]">
        {children}
      </body>
    </html>
  );
}
